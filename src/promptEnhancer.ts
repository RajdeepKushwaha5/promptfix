import * as vscode from 'vscode';
import { ConfigManager } from './configManager';
import { PromptRequest, PromptResponse } from './types';
import { APIClient } from './apiClient';
import { detectIntent, Intent, DetectedIntent, getIntentEnhancements } from './intentDetector';
import { detectFramework, DetectedFramework, getFrameworkEnhancement } from './frameworkDetector';
import { collectContext, formatContextForPrompt, CollectedContext } from './contextCollector';

export class PromptEnhancer {
	private apiClient: APIClient;

	constructor(private configManager: ConfigManager) {
		this.apiClient = new APIClient(configManager);
	}

	async improvePrompt(
		userPrompt: string,
		codeContext?: string,
		currentDocument?: vscode.TextDocument
	): Promise<PromptResponse & { intent?: string; framework?: string; rawPrompt?: string }> {
		const model = this.configManager.getSelectedModel();

		// Validate that API key is configured
		if (!this.configManager.isApiKeyConfigured(model)) {
			throw new Error(`Please configure your ${model} API key in settings.`);
		}

		if (!userPrompt || userPrompt.trim().length === 0) {
			throw new Error('Please provide a prompt to improve.');
		}

		// **① INTENT INTELLIGENCE** - Understand what user wants
		const detectedIntent = detectIntent(userPrompt, codeContext);

		// **② CONTEXT INTELLIGENCE** - Gather relevant files if document provided
		let contextData: CollectedContext | null = null;
		let frameworkData: DetectedFramework | null = null;

		if (currentDocument) {
			try {
				contextData = await collectContext(currentDocument, codeContext);
				frameworkData = detectFramework(currentDocument.uri.fsPath, currentDocument.getText());
			} catch (e) {
				// Continue without additional context if collection fails
			}
		}

		// **③ PROMPT ENGINEERING INTELLIGENCE** - Build professional prompt
		let enhancedPrompt = userPrompt;

		// Add intent-specific guidance
		const intentEnhancements = getIntentEnhancements(detectedIntent.intent);
		enhancedPrompt = `${intentEnhancements}\n\nUser Request:\n${userPrompt}`;

		// Add framework-specific guidance
		if (frameworkData && frameworkData.framework && frameworkData.framework !== 'unknown') {
			const frameworkGuidance = getFrameworkEnhancement(frameworkData.framework, frameworkData.testFramework);
			enhancedPrompt += `\n\n${frameworkGuidance}`;
		}

		// Add context if available
		if (contextData && contextData.fileCount > 1) {
			enhancedPrompt += `\n\n### Project Context\n${contextData.summary}`;

			// Add relevant files with summary (not full content to save tokens)
			if (contextData.imports.length > 0) {
				enhancedPrompt += '\n\nRelated modules included for context.';
			}
			if (contextData.tests.length > 0) {
				enhancedPrompt += '\n\nExisting tests included for patterns reference.';
			}
		}

		// Add confidence note if low
		if (detectedIntent.confidence < 40) {
			enhancedPrompt += `\n\nNote: Could not clearly determine intent. Original prompt may need refinement.`;
		}

		// Build the request
		const request: PromptRequest = {
			userPrompt: enhancedPrompt,
			codeContext: codeContext,
			model: model,
			intent: detectedIntent.intent,
			framework: frameworkData?.framework,
		};

		try {
			const response = await this.apiClient.improvePrompt(request);
			return {
				...response,
				intent: detectedIntent.intent,
				framework: frameworkData?.framework,
				rawPrompt: enhancedPrompt,
			};
		} catch (error) {
			throw new Error(`Failed to improve prompt: ${error instanceof Error ? error.message : 'Unknown error'}`);
		}
	}

	/**
	 * Get detailed intent analysis for transparency
	 */
	getIntentAnalysis(userPrompt: string, codeContext?: string): DetectedIntent {
		return detectIntent(userPrompt, codeContext);
	}

	/**
	 * Get framework analysis for transparency
	 */
	getFrameworkAnalysis(document: vscode.TextDocument): DetectedFramework | null {
		try {
			return detectFramework(document.uri.fsPath, document.getText());
		} catch (e) {
			return null;
		}
	}

	getAvailableModels(): { name: string; id: string; configured: boolean }[] {
		return [
			{
				name: 'OpenAI GPT-4/3.5',
				id: 'openai',
				configured: this.configManager.isApiKeyConfigured('openai'),
			},
			{
				name: 'Anthropic Claude',
				id: 'anthropic',
				configured: this.configManager.isApiKeyConfigured('anthropic'),
			},
			{
				name: 'Google Gemini',
				id: 'gemini',
				configured: this.configManager.isApiKeyConfigured('gemini'),
			},
		];
	}

	getCurrentModel(): string {
		return this.configManager.getSelectedModel();
	}
}
