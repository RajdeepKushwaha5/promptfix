import * as vscode from 'vscode';
import { ConfigManager } from './configManager';
import { PromptEnhancer } from './promptEnhancer';
import { ApiKeyManager } from './apiKeyManager';
import { detectIntent, getConfidenceLabel } from './intentDetector';

/**
 * Provides the sidebar webview for PromptFix chat interface.
 * This registers as a WebviewViewProvider so it appears in the activity bar.
 */
export class SidebarProvider implements vscode.WebviewViewProvider {
	public static readonly viewType = 'promptfix.chatView';

	private view?: vscode.WebviewView;
	private apiKeyManager: ApiKeyManager;

	constructor(
		private readonly context: vscode.ExtensionContext,
		private readonly configManager: ConfigManager,
		private readonly promptEnhancer: PromptEnhancer,
	) {
		this.apiKeyManager = new ApiKeyManager(context, context.secrets);
	}

	public resolveWebviewView(
		webviewView: vscode.WebviewView,
		_context: vscode.WebviewViewResolveContext,
		_token: vscode.CancellationToken,
	): void {
		this.view = webviewView;

		webviewView.webview.options = {
			enableScripts: true,
			localResourceRoots: [this.context.extensionUri],
		};

		webviewView.webview.html = this.getHtml();

		webviewView.webview.onDidReceiveMessage(async (message) => {
			await this.handleMessage(message);
		});
	}

	/**
	 * Send selected code from the editor into the sidebar chat
	 */
	public sendSelection(text: string): void {
		this.view?.webview.postMessage({ type: 'setContext', code: text });
	}

	/**
	 * Focus the sidebar view
	 */
	public focus(): void {
		this.view?.show?.(true);
	}

	// ── Message Router ─────────────────────────────────────────────

	private async handleMessage(msg: any): Promise<void> {
		switch (msg.command) {
			case 'improve':
				await this.handleImprove(msg.prompt, msg.code);
				break;
			case 'saveApiKey':
				await this.handleSaveKey(msg.provider, msg.key);
				break;
			case 'getStatus':
				await this.sendStatus();
				break;
			case 'openExternal':
				if (msg.url) {
					vscode.env.openExternal(vscode.Uri.parse(msg.url));
				}
				break;
			case 'copy':
				if (msg.text) {
					await vscode.env.clipboard.writeText(msg.text);
					this.post({ type: 'toast', text: 'Copied to clipboard' });
				}
				break;
			case 'insert':
				await this.insertAtCursor(msg.text);
				break;
			case 'grabSelection':
				this.grabEditorSelection();
				break;
		}
	}

	// ── Core: Improve Prompt ───────────────────────────────────────

	private async handleImprove(userPrompt: string, codeContext?: string): Promise<void> {
		if (!userPrompt || !userPrompt.trim()) {
			this.post({ type: 'error', text: 'Please enter a prompt.' });
			return;
		}

		// Check API key
		const model = this.configManager.getSelectedModel();
		if (!this.configManager.isApiKeyConfigured(model)) {
			this.post({ type: 'needsKey' });
			return;
		}

		// Show user message in chat
		this.post({ type: 'userMessage', text: userPrompt, code: codeContext });

		// Show loading
		this.post({ type: 'loading', active: true });

		try {
			// Detect intent for transparency
			const intent = detectIntent(userPrompt, codeContext);

			// Pass active editor document for framework detection & context collection
			const currentDocument = vscode.window.activeTextEditor?.document;
			const response = await this.promptEnhancer.improvePrompt(userPrompt, codeContext, currentDocument);

			this.post({
				type: 'result',
				improvedPrompt: response.improvedPrompt,
				suggestions: response.suggestions,
				reasoning: response.reasoning,
				intent: intent.intent,
				confidence: getConfidenceLabel(intent.confidence),
			});
		} catch (error) {
			const message = error instanceof Error ? error.message : 'Something went wrong';
			this.post({ type: 'error', text: message });
		} finally {
			this.post({ type: 'loading', active: false });
		}
	}

	// ── API Key Management ─────────────────────────────────────────

	private async handleSaveKey(provider: string, key: string): Promise<void> {
		try {
			await this.apiKeyManager.saveKey(provider, key);
			this.configManager.setSelectedModel(provider);
			this.post({ type: 'keySaved', provider });
		} catch (error) {
			const message = error instanceof Error ? error.message : 'Failed to save key';
			this.post({ type: 'error', text: message });
		}
	}

	private async sendStatus(): Promise<void> {
		const model = this.configManager.getSelectedModel();
		const hasKey = this.configManager.isApiKeyConfigured(model);
		const provider = await this.apiKeyManager.getConfiguredProvider();
		this.post({ type: 'status', hasKey, model, provider: provider || model });
	}

	// ── Helpers ────────────────────────────────────────────────────

	private grabEditorSelection(): void {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			this.post({ type: 'toast', text: 'No active editor' });
			return;
		}
		const selection = editor.selection;
		const text = editor.document.getText(selection);
		if (!text) {
			this.post({ type: 'toast', text: 'No text selected in editor' });
			return;
		}
		this.post({ type: 'setContext', code: text });
	}

	private async insertAtCursor(text: string): Promise<void> {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			vscode.window.showWarningMessage('No active editor to insert into');
			return;
		}
		await editor.edit((b) => b.insert(editor.selection.active, text));
		this.post({ type: 'toast', text: 'Inserted at cursor' });
	}

	private post(message: Record<string, unknown>): void {
		this.view?.webview.postMessage(message);
	}

	// ── HTML ───────────────────────────────────────────────────────

	private getHtml(): string {
		const logoUri = this.view?.webview.asWebviewUri(
			vscode.Uri.joinPath(this.context.extensionUri, 'public', 'logo.png')
		);

		return /*html*/ `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>PromptFix</title>
<style>
/* ── Reset & Base ──────────────────────────────────── */
*{margin:0;padding:0;box-sizing:border-box}
html,body{height:100%;overflow:hidden}
body{
	font-family:var(--vscode-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
	font-size:13px;
	color:var(--vscode-foreground);
	background:var(--vscode-sideBar-background, var(--vscode-editor-background));
	display:flex;flex-direction:column;
}

/* ── Layout ────────────────────────────────────────── */
.app{display:flex;flex-direction:column;height:100vh}

.header{
	display:flex;align-items:center;gap:10px;
	padding:14px 16px 12px;
	border-bottom:1px solid var(--vscode-sideBarSectionHeader-border, var(--vscode-widget-border));
	flex-shrink:0;
	background:var(--vscode-sideBar-background, var(--vscode-editor-background));
}
.header-logo{
	width:22px;height:22px;border-radius:4px;
	object-fit:contain;flex-shrink:0;
}
.header-text{display:flex;flex-direction:column;min-width:0}
.header h2{
	font-size:12px;font-weight:700;
	text-transform:uppercase;letter-spacing:.6px;
	color:var(--vscode-sideBarTitle-foreground, var(--vscode-foreground));
	line-height:1.2;
}
.header .subtitle{
	font-size:10.5px;color:var(--vscode-descriptionForeground);
	margin-top:1px;line-height:1.2;
}

/* ── Chat Area ─────────────────────────────────────── */
.chat-area{
	flex:1;overflow-y:auto;padding:12px 14px 8px;
	scroll-behavior:smooth;
}
.chat-area::-webkit-scrollbar{width:5px}
.chat-area::-webkit-scrollbar-track{background:transparent}
.chat-area::-webkit-scrollbar-thumb{background:var(--vscode-scrollbarSlider-background);border-radius:3px}
.chat-area::-webkit-scrollbar-thumb:hover{background:var(--vscode-scrollbarSlider-hoverBackground)}

/* ── Messages ──────────────────────────────────────── */
.message{margin-bottom:14px;animation:fadeSlide .25s ease}
@keyframes fadeSlide{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

.msg-user{
	background:var(--vscode-button-background);
	color:var(--vscode-button-foreground);
	padding:9px 14px;border-radius:14px 14px 4px 14px;
	max-width:88%;margin-left:auto;
	font-size:12.5px;line-height:1.55;word-break:break-word;
}

.msg-assistant{
	background:var(--vscode-input-background);
	border:1px solid var(--vscode-widget-border);
	padding:0;border-radius:6px;
	max-width:100%;font-size:12.5px;line-height:1.55;
	overflow:hidden;
}

.msg-code{
	background:var(--vscode-textCodeBlock-background, var(--vscode-editor-background));
	border:1px solid var(--vscode-widget-border);
	border-radius:5px;padding:8px 10px;margin:6px 0 2px;
	font-family:var(--vscode-editor-font-family, 'Consolas', 'Courier New', monospace);
	font-size:11.5px;max-height:100px;overflow-y:auto;
	white-space:pre-wrap;word-break:break-all;
	color:var(--vscode-editor-foreground);
}

/* ── Result Card ───────────────────────────────────── */
.result-card{padding:12px 14px}

.result-header{
	display:flex;align-items:center;gap:8px;
	margin-bottom:10px;flex-wrap:wrap;
}
.intent-badge{
	display:inline-flex;align-items:center;
	padding:3px 10px;
	font-size:10px;font-weight:600;
	text-transform:uppercase;letter-spacing:.4px;
	background:var(--vscode-badge-background);
	color:var(--vscode-badge-foreground);
	border-radius:12px;
	white-space:nowrap;
}
.confidence-tag{
	font-size:10px;
	color:var(--vscode-descriptionForeground);
	font-weight:500;
}

.result-section{margin-bottom:12px}
.result-section:last-child{margin-bottom:0}

.result-label{
	font-size:10px;font-weight:700;
	text-transform:uppercase;letter-spacing:.5px;
	color:var(--vscode-descriptionForeground);
	margin-bottom:6px;
	display:flex;align-items:center;gap:5px;
}
.result-label::before{
	content:'';display:inline-block;
	width:3px;height:10px;border-radius:1px;
	background:var(--vscode-focusBorder);
	flex-shrink:0;
}

.result-prompt{
	background:var(--vscode-editor-background);
	border:1px solid var(--vscode-widget-border);
	border-left:3px solid var(--vscode-focusBorder);
	padding:10px 12px;border-radius:0 4px 4px 0;
	font-size:12.5px;line-height:1.65;
	white-space:pre-wrap;word-break:break-word;
}

.result-actions{
	display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;
}
.result-actions button{
	padding:5px 12px;font-size:11px;font-weight:500;
	background:var(--vscode-button-secondaryBackground);
	color:var(--vscode-button-secondaryForeground);
	border:none;border-radius:4px;cursor:pointer;
	transition:background .15s;
}
.result-actions button:hover{background:var(--vscode-button-secondaryHoverBackground)}
.result-actions button:active{opacity:.85}

.suggestions-list{
	margin:0;padding-left:18px;
	font-size:12px;line-height:1.8;
	color:var(--vscode-descriptionForeground);
}
.suggestions-list li{margin-bottom:2px}
.suggestions-list li::marker{color:var(--vscode-focusBorder)}

.reasoning-text{
	font-size:12px;line-height:1.55;
	color:var(--vscode-descriptionForeground);
	border-left:3px solid var(--vscode-testing-iconPassed, #28a745);
	padding:8px 12px;border-radius:0 4px 4px 0;
	background:var(--vscode-editor-background);
}

/* ── Welcome / Key Setup ───────────────────────────── */
.welcome{
	padding:24px 12px 16px;
	display:flex;flex-direction:column;align-items:center;
	text-align:center;
}
.welcome-logo{
	width:48px;height:48px;border-radius:10px;
	margin-bottom:14px;object-fit:contain;
}
.welcome h3{font-size:15px;font-weight:600;margin-bottom:4px}
.welcome p{font-size:12px;color:var(--vscode-descriptionForeground);margin:3px 0;line-height:1.5}

.tip-box{
	margin-top:16px;padding:10px 14px;
	background:var(--vscode-input-background);
	border:1px solid var(--vscode-widget-border);
	border-radius:6px;font-size:11px;
	color:var(--vscode-descriptionForeground);
	line-height:1.5;text-align:left;width:100%;
}
.tip-box strong{color:var(--vscode-foreground);font-weight:600}

.key-setup{margin-top:18px;text-align:left;width:100%}
.key-setup label{
	display:block;font-size:10px;font-weight:700;
	margin-bottom:5px;text-transform:uppercase;
	letter-spacing:.5px;color:var(--vscode-descriptionForeground);
}
.key-setup select,.key-setup input{
	width:100%;padding:8px 10px;margin-bottom:12px;
	background:var(--vscode-input-background);
	color:var(--vscode-input-foreground);
	border:1px solid var(--vscode-input-border);
	border-radius:5px;font-size:12px;
	font-family:inherit;
}
.key-setup input:focus,.key-setup select:focus{
	outline:none;border-color:var(--vscode-focusBorder);
	box-shadow:0 0 0 1px var(--vscode-focusBorder);
}
.key-link{
	font-size:11px;color:var(--vscode-textLink-foreground);
	cursor:pointer;text-decoration:none;
	margin-bottom:12px;display:inline-flex;align-items:center;gap:4px;
}
.key-link:hover{text-decoration:underline}
.key-link::after{content:'\\2197';font-size:10px}

.save-key-btn{
	width:100%;padding:9px;
	background:var(--vscode-button-background);
	color:var(--vscode-button-foreground);
	border:none;border-radius:5px;font-size:12px;
	font-weight:600;cursor:pointer;
	transition:background .15s;
}
.save-key-btn:hover{background:var(--vscode-button-hoverBackground)}
.save-key-btn:active{opacity:.9}

.key-note{
	margin-top:10px;font-size:10.5px;
	color:var(--vscode-descriptionForeground);
	text-align:center;line-height:1.4;
}

/* ── Loading ───────────────────────────────────────── */
.typing-indicator{
	display:flex;align-items:center;gap:5px;
	padding:10px 14px;margin-bottom:12px;
}
.typing-indicator .dot{
	width:6px;height:6px;border-radius:50%;
	background:var(--vscode-descriptionForeground);
	animation:bounce .6s infinite alternate;
}
.typing-indicator .dot:nth-child(2){animation-delay:.15s}
.typing-indicator .dot:nth-child(3){animation-delay:.3s}
@keyframes bounce{to{opacity:.3;transform:translateY(-4px)}}

/* ── Error ─────────────────────────────────────────── */
.msg-error{
	background:var(--vscode-inputValidation-errorBackground, rgba(220,53,69,.08));
	border:1px solid var(--vscode-inputValidation-errorBorder, rgba(220,53,69,.4));
	color:var(--vscode-errorForeground, #dc3545);
	padding:9px 12px;border-radius:6px;font-size:12px;
	margin-bottom:12px;line-height:1.5;
}

/* ── Toast ─────────────────────────────────────────── */
.toast{
	position:fixed;bottom:64px;left:50%;transform:translateX(-50%);
	padding:7px 16px;font-size:11px;font-weight:500;
	background:var(--vscode-badge-background);
	color:var(--vscode-badge-foreground);
	border-radius:6px;z-index:100;
	box-shadow:0 2px 8px rgba(0,0,0,.15);
	animation:toastIn .2s ease,toastOut .2s ease 1.8s forwards;
}
@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
@keyframes toastOut{to{opacity:0;pointer-events:none}}

/* ── Input Bar ─────────────────────────────────────── */
.input-bar{
	flex-shrink:0;
	border-top:1px solid var(--vscode-sideBarSectionHeader-border, var(--vscode-widget-border));
	padding:10px 12px;
	background:var(--vscode-sideBar-background, var(--vscode-editor-background));
}

.context-chip{
	display:flex;align-items:center;gap:6px;
	padding:5px 10px;margin-bottom:8px;
	background:var(--vscode-input-background);
	border:1px solid var(--vscode-widget-border);
	border-radius:5px;font-size:11px;
	color:var(--vscode-descriptionForeground);
}
.context-chip-icon{
	width:14px;height:14px;flex-shrink:0;
	fill:none;stroke:var(--vscode-descriptionForeground);stroke-width:2;
}
.context-chip .remove{
	margin-left:auto;cursor:pointer;font-size:14px;
	color:var(--vscode-descriptionForeground);opacity:.6;
	line-height:1;padding:0 2px;
}
.context-chip .remove:hover{opacity:1;color:var(--vscode-errorForeground)}

.input-row{display:flex;gap:8px;align-items:flex-end}
.input-row textarea{
	flex:1;resize:none;
	padding:8px 12px;min-height:36px;max-height:120px;
	background:var(--vscode-input-background);
	color:var(--vscode-input-foreground);
	border:1px solid var(--vscode-input-border);
	border-radius:8px;font-size:12.5px;
	font-family:inherit;line-height:1.45;
	transition:border-color .15s;
}
.input-row textarea:focus{
	outline:none;border-color:var(--vscode-focusBorder);
	box-shadow:0 0 0 1px var(--vscode-focusBorder);
}
.input-row textarea::placeholder{color:var(--vscode-input-placeholderForeground)}

.send-btn{
	width:34px;height:34px;
	background:var(--vscode-button-background);
	color:var(--vscode-button-foreground);
	border:none;border-radius:8px;cursor:pointer;
	display:flex;align-items:center;justify-content:center;
	flex-shrink:0;transition:background .15s,transform .1s;
}
.send-btn:hover{background:var(--vscode-button-hoverBackground)}
.send-btn:active{transform:scale(.95)}
.send-btn:disabled{opacity:.35;cursor:default;transform:none}
.send-btn svg{width:16px;height:16px}

.toolbar{display:flex;gap:4px;margin-top:6px}
.toolbar button{
	padding:3px 8px;font-size:10.5px;
	background:transparent;color:var(--vscode-descriptionForeground);
	border:1px solid transparent;border-radius:4px;cursor:pointer;
	transition:all .15s;font-weight:500;
}
.toolbar button:hover{
	background:var(--vscode-toolbar-hoverBackground, var(--vscode-input-background));
	border-color:var(--vscode-widget-border);
	color:var(--vscode-foreground);
}

.hidden{display:none!important}

/* ── Responsive ────────────────────────────────────── */
@media (max-width: 260px) {
	.header{padding:10px 12px 8px}
	.header h2{font-size:11px}
	.chat-area{padding:8px 10px}
	.input-bar{padding:8px 10px}
	.result-card{padding:10px 12px}
	.result-prompt{padding:8px 10px;font-size:12px}
	.msg-user{padding:7px 10px;font-size:12px}
	.welcome{padding:16px 8px 12px}
	.welcome-logo{width:36px;height:36px}
}
</style>
</head>
<body>
<div class="app">
	<!-- Header -->
	<div class="header">
		${logoUri ? `<img class="header-logo" src="${logoUri}" alt="PromptFix" />` : ''}
		<div class="header-text">
			<h2>PromptFix</h2>
			<div class="subtitle">AI prompt engineering assistant</div>
		</div>
	</div>

	<!-- Chat Area -->
	<div class="chat-area" id="chatArea">
		<!-- Welcome screen -->
		<div class="welcome" id="welcomeScreen">
			${logoUri ? `<img class="welcome-logo" src="${logoUri}" alt="PromptFix" />` : ''}
			<h3>Welcome to PromptFix</h3>
			<p>Write a prompt below and get a clear, professional version back.</p>
			<div class="tip-box">
				<strong>Tip:</strong> Select code in the editor, then click <strong>Attach Selection</strong> to include context with your prompt.
			</div>
		</div>

		<!-- API Key setup -->
		<div class="welcome hidden" id="keySetupScreen">
			${logoUri ? `<img class="welcome-logo" src="${logoUri}" alt="PromptFix" />` : ''}
			<h3>Set Up API Key</h3>
			<p>Connect an AI provider to start improving prompts.</p>
			<div class="key-setup">
				<label for="providerSelect">Provider</label>
				<select id="providerSelect">
					<option value="openai">OpenAI (GPT-4)</option>
					<option value="anthropic">Anthropic (Claude)</option>
					<option value="gemini">Google (Gemini)</option>
				</select>
				<div id="keyLink" class="key-link" data-url="https://platform.openai.com/api-keys">Get your API key</div>
				<label for="keyInput">API Key</label>
				<input type="password" id="keyInput" placeholder="sk-..." autocomplete="off"/>
				<button class="save-key-btn" id="saveKeyBtn">Save Key</button>
				<p class="key-note">Stored securely on your machine via VS Code SecretStorage. Never sent to us.</p>
			</div>
		</div>
	</div>

	<!-- Typing indicator -->
	<div class="typing-indicator hidden" id="loadingIndicator">
		<div class="dot"></div><div class="dot"></div><div class="dot"></div>
	</div>

	<!-- Input Bar -->
	<div class="input-bar">
		<div class="context-chip hidden" id="contextChip">
			<svg class="context-chip-icon" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
				<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
				<polyline points="13 2 13 9 20 9"></polyline>
			</svg>
			<span id="contextLabel">Code attached</span>
			<span class="remove" id="removeContext">&times;</span>
		</div>
		<div class="input-row">
			<textarea id="promptInput"
				placeholder="Describe what you want the AI to do..."
				rows="1"></textarea>
			<button class="send-btn" id="sendBtn" title="Send (Ctrl+Enter)">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<line x1="22" y1="2" x2="11" y2="13"></line>
					<polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
				</svg>
			</button>
		</div>
		<div class="toolbar">
			<button id="attachBtn" title="Attach selected code from editor">Attach Selection</button>
			<button id="clearBtn" title="Clear chat history">Clear</button>
		</div>
	</div>
</div>

<script>
(function(){
	const vscode = acquireVsCodeApi();

	// DOM refs
	const chatArea = document.getElementById('chatArea');
	const welcomeScreen = document.getElementById('welcomeScreen');
	const keySetupScreen = document.getElementById('keySetupScreen');
	const loadingIndicator = document.getElementById('loadingIndicator');
	const promptInput = document.getElementById('promptInput');
	const sendBtn = document.getElementById('sendBtn');
	const attachBtn = document.getElementById('attachBtn');
	const clearBtn = document.getElementById('clearBtn');
	const contextChip = document.getElementById('contextChip');
	const contextLabel = document.getElementById('contextLabel');
	const removeContext = document.getElementById('removeContext');
	const providerSelect = document.getElementById('providerSelect');
	const keyLink = document.getElementById('keyLink');
	const keyInput = document.getElementById('keyInput');
	const saveKeyBtn = document.getElementById('saveKeyBtn');

	let attachedCode = '';
	let hasMessages = false;
	let resultCounter = 0;

	// Provider URLs
	const providerUrls = {
		openai: 'https://platform.openai.com/api-keys',
		anthropic: 'https://console.anthropic.com',
		gemini: 'https://aistudio.google.com/apikey'
	};
	const providerPrefixes = {
		openai: 'sk-...',
		anthropic: 'sk-ant-...',
		gemini: 'AIza...'
	};

	// ── Auto-resize textarea ──────────────────────────
	promptInput.addEventListener('input', () => {
		promptInput.style.height = 'auto';
		promptInput.style.height = Math.min(promptInput.scrollHeight, 120) + 'px';
	});

	// ── Send ──────────────────────────────────────────
	function send() {
		const text = promptInput.value.trim();
		if (!text) return;
		vscode.postMessage({ command: 'improve', prompt: text, code: attachedCode || undefined });
		promptInput.value = '';
		promptInput.style.height = 'auto';
	}

	sendBtn.addEventListener('click', send);
	promptInput.addEventListener('keydown', (e) => {
		if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
			e.preventDefault();
			send();
		}
	});

	// ── Attach code ───────────────────────────────────
	attachBtn.addEventListener('click', () => {
		vscode.postMessage({ command: 'grabSelection' });
	});

	removeContext.addEventListener('click', () => {
		attachedCode = '';
		contextChip.classList.add('hidden');
	});

	// ── Clear ─────────────────────────────────────────
	clearBtn.addEventListener('click', () => {
		chatArea.querySelectorAll('.message,.msg-error').forEach(el => el.remove());
		hasMessages = false;
		resultCounter = 0;
		welcomeScreen.classList.remove('hidden');
	});

	// ── Key setup ─────────────────────────────────────
	providerSelect.addEventListener('change', () => {
		const p = providerSelect.value;
		keyLink.dataset.url = providerUrls[p] || '';
		keyLink.textContent = 'Get your API key';
		keyInput.placeholder = providerPrefixes[p] || 'Your key...';
	});
	keyLink.addEventListener('click', () => {
		const url = keyLink.dataset.url;
		if (url) vscode.postMessage({ command: 'openExternal', url });
	});
	saveKeyBtn.addEventListener('click', () => {
		const key = keyInput.value.trim();
		if (!key) return;
		vscode.postMessage({ command: 'saveApiKey', provider: providerSelect.value, key });
	});

	// ── Helpers ───────────────────────────────────────
	function scrollBottom() {
		requestAnimationFrame(() => {
			chatArea.scrollTop = chatArea.scrollHeight;
		});
	}

	function addUserBubble(text, code) {
		if (!hasMessages) {
			welcomeScreen.classList.add('hidden');
			keySetupScreen.classList.add('hidden');
			hasMessages = true;
		}
		const div = document.createElement('div');
		div.className = 'message';
		let html = '<div class="msg-user">' + escapeHtml(text) + '</div>';
		if (code) {
			const preview = code.length > 400 ? code.substring(0, 400) + '\\n...' : code;
			html += '<div class="msg-code">' + escapeHtml(preview) + '</div>';
		}
		div.innerHTML = html;
		chatArea.appendChild(div);
		scrollBottom();
	}

	function addResultBubble(data) {
		resultCounter++;
		const resultId = 'result-' + resultCounter;

		const div = document.createElement('div');
		div.className = 'message';
		let html = '<div class="msg-assistant"><div class="result-card">';

		// Intent + confidence header
		if (data.intent) {
			html += '<div class="result-header">';
			html += '<span class="intent-badge">' + escapeHtml(data.intent) + '</span>';
			if (data.confidence) {
				html += '<span class="confidence-tag">' + escapeHtml(data.confidence) + ' confidence</span>';
			}
			html += '</div>';
		}

		// Improved prompt
		html += '<div class="result-section">';
		html += '<div class="result-label">Improved Prompt</div>';
		html += '<div class="result-prompt" id="' + resultId + '">' + escapeHtml(data.improvedPrompt) + '</div>';
		html += '<div class="result-actions">';
		html += '<button onclick="copyResult(\\'' + resultId + '\\')">Copy</button>';
		html += '<button onclick="insertResult(\\'' + resultId + '\\')">Insert at Cursor</button>';
		html += '</div></div>';

		// Suggestions
		if (data.suggestions && data.suggestions.length) {
			html += '<div class="result-section">';
			html += '<div class="result-label">What Changed</div>';
			html += '<ul class="suggestions-list">';
			data.suggestions.forEach(function(s) { html += '<li>' + escapeHtml(s) + '</li>'; });
			html += '</ul></div>';
		}

		// Reasoning
		if (data.reasoning) {
			html += '<div class="result-section">';
			html += '<div class="result-label">Why</div>';
			html += '<div class="reasoning-text">' + escapeHtml(data.reasoning) + '</div>';
			html += '</div>';
		}

		html += '</div></div>';
		div.innerHTML = html;
		chatArea.appendChild(div);
		scrollBottom();
	}

	function addError(text) {
		const div = document.createElement('div');
		div.className = 'msg-error';
		div.textContent = text;
		chatArea.appendChild(div);
		scrollBottom();
	}

	function showToast(text) {
		const t = document.createElement('div');
		t.className = 'toast';
		t.textContent = text;
		document.body.appendChild(t);
		setTimeout(function() { t.remove(); }, 2200);
	}

	function escapeHtml(str) {
		if (!str) return '';
		return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
	}

	// Global functions for onclick handlers
	window.copyResult = function(id) {
		const el = document.getElementById(id);
		if (el) vscode.postMessage({ command: 'copy', text: el.textContent });
	};
	window.insertResult = function(id) {
		const el = document.getElementById(id);
		if (el) vscode.postMessage({ command: 'insert', text: el.textContent });
	};

	// ── Message handler ───────────────────────────────
	window.addEventListener('message', function(event) {
		const msg = event.data;
		switch (msg.type) {
			case 'userMessage':
				addUserBubble(msg.text, msg.code);
				break;
			case 'result':
				addResultBubble(msg);
				break;
			case 'error':
				addError(msg.text);
				break;
			case 'loading':
				loadingIndicator.classList.toggle('hidden', !msg.active);
				sendBtn.disabled = msg.active;
				if (msg.active) scrollBottom();
				break;
			case 'needsKey':
				welcomeScreen.classList.add('hidden');
				keySetupScreen.classList.remove('hidden');
				break;
			case 'keySaved':
				keySetupScreen.classList.add('hidden');
				if (!hasMessages) welcomeScreen.classList.remove('hidden');
				showToast('API key saved for ' + msg.provider);
				keyInput.value = '';
				break;
			case 'setContext':
				if (msg.code) {
					attachedCode = msg.code;
					var lines = msg.code.split('\\n').length;
					contextLabel.textContent = 'Code attached (' + lines + ' line' + (lines !== 1 ? 's' : '') + ')';
					contextChip.classList.remove('hidden');
				}
				break;
			case 'toast':
				showToast(msg.text);
				break;
			case 'status':
				if (!msg.hasKey && !hasMessages) {
					welcomeScreen.classList.add('hidden');
					keySetupScreen.classList.remove('hidden');
				}
				break;
		}
	});

	// Focus textarea on load
	promptInput.focus();

	// Request status on load
	vscode.postMessage({ command: 'getStatus' });
})();
</script>
</body>
</html>`;
	}
}
