import * as vscode from 'vscode';
import { ConfigManager } from './configManager';
import { PromptEnhancer } from './promptEnhancer';
import { SidebarProvider } from './sidebarProvider';

export function activate(context: vscode.ExtensionContext) {
	const configManager = new ConfigManager();
	const promptEnhancer = new PromptEnhancer(configManager);

	// Register the sidebar webview provider (appears in the Activity Bar)
	const sidebarProvider = new SidebarProvider(context, configManager, promptEnhancer);
	context.subscriptions.push(
		vscode.window.registerWebviewViewProvider(SidebarProvider.viewType, sidebarProvider)
	);

	// Command: Open / focus the sidebar chat
	context.subscriptions.push(
		vscode.commands.registerCommand('promptfix.improvePrompt', () => {
			vscode.commands.executeCommand('promptfix.chatView.focus');
		})
	);

	// Command: Focus the chat panel explicitly
	context.subscriptions.push(
		vscode.commands.registerCommand('promptfix.focusChat', () => {
			vscode.commands.executeCommand('promptfix.chatView.focus');
		})
	);

	// Command: Open VS Code settings filtered to PromptFix
	context.subscriptions.push(
		vscode.commands.registerCommand('promptfix.openSettings', () => {
			vscode.commands.executeCommand('workbench.action.openSettings', 'promptfix');
		})
	);

	// Command: Improve prompt from selected code
	context.subscriptions.push(
		vscode.commands.registerCommand('promptfix.improveFromSelection', () => {
			const editor = vscode.window.activeTextEditor;
			if (!editor) {
				vscode.window.showWarningMessage('No active editor');
				return;
			}
			const text = editor.document.getText(editor.selection);
			if (!text) {
				vscode.window.showWarningMessage('Please select some code first');
				return;
			}
			// Focus sidebar and send the selection
			vscode.commands.executeCommand('promptfix.chatView.focus');
			sidebarProvider.sendSelection(text);
		})
	);
}

export function deactivate() {
	// nothing to clean up — sidebar is managed by VS Code
}
