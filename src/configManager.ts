import * as vscode from 'vscode';

export class ConfigManager {
	private config: vscode.WorkspaceConfiguration;

	constructor() {
		this.config = vscode.workspace.getConfiguration('promptfix');
	}

	getSelectedModel(): string {
		return this.config.get('selectedModel', 'openai');
	}

	setSelectedModel(model: string): void {
		this.config.update('selectedModel', model, vscode.ConfigurationTarget.Global);
	}

	getOpenAIApiKey(): string {
		return this.config.get('openaiApiKey', '');
	}

	setOpenAIApiKey(key: string): void {
		this.config.update('openaiApiKey', key, vscode.ConfigurationTarget.Global);
	}

	getAnthropicApiKey(): string {
		return this.config.get('anthropicApiKey', '');
	}

	setAnthropicApiKey(key: string): void {
		this.config.update('anthropicApiKey', key, vscode.ConfigurationTarget.Global);
	}

	getGeminiApiKey(): string {
		return this.config.get('geminiApiKey', '');
	}

	setGeminiApiKey(key: string): void {
		this.config.update('geminiApiKey', key, vscode.ConfigurationTarget.Global);
	}

	getApiKey(model: string = this.getSelectedModel()): string {
		switch (model.toLowerCase()) {
			case 'openai':
				return this.getOpenAIApiKey();
			case 'anthropic':
				return this.getAnthropicApiKey();
			case 'gemini':
				return this.getGeminiApiKey();
			default:
				return '';
		}
	}

	isApiKeyConfigured(model: string = this.getSelectedModel()): boolean {
		const key = this.getApiKey(model);
		return typeof key === 'string' && key.length > 0;
	}

	getIncludeCodeContext(): boolean {
		return this.config.get('includeCodeContext', true);
	}

	getModelTemperature(): number {
		return this.config.get('modelTemperature', 0.7);
	}

	refreshConfig(): void {
		this.config = vscode.workspace.getConfiguration('promptfix');
	}
}
