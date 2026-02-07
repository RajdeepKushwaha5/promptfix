import { ConfigManager } from './configManager';
import { PromptRequest, PromptResponse } from './types';

/**
 * Shared system prompt used across all providers.
 * Single source of truth prevents drift between OpenAI/Anthropic/Gemini.
 */
const SYSTEM_PROMPT = `You are an expert prompt engineer specializing in extracting maximum value from AI models.

Your role: Transform vague user requests into crystal-clear, actionable prompts.

When improving a prompt, consider:

CLARITY & SPECIFICITY
- Define the exact task (build, fix, optimize, explain, etc.)
- Specify desired output format and structure
- Include concrete examples when relevant
- State any constraints or requirements

CONTEXT AWARENESS
- Determine the domain (frontend, backend, database, testing, etc.)
- Tailor language and expectations to that domain
- Reference best practices for that field

PROFESSIONAL QUALITY
- For UI/Frontend: Request polished, modern design patterns (accessibility, responsiveness, dark mode)
- For APIs/Backend: Request scalability, security, error handling
- For Testing: Request comprehensive coverage and edge cases
- For Code: Request clean architecture, documentation, performance

STRUCTURE
- Include who, what, why, and how
- Specify acceptance criteria
- Define scope boundaries
- Mention performance or quality expectations

OUTPUT: Return ONLY valid JSON with these fields (no markdown fences):
{
  "improvedPrompt": "The enhanced, professional prompt",
  "suggestions": ["What specifically was improved", "Why this matters", "Best practice applied"],
  "reasoning": "Why these improvements lead to better AI results"
}`;

function buildUserMessage(request: PromptRequest): string {
	let msg = `Original prompt: "${request.userPrompt}"`;
	if (request.codeContext) {
		msg += `\n\nCode context:\n${request.codeContext}`;
	}
	msg += '\n\nTransform this into a professional, high-quality prompt that will produce excellent AI results.';
	return msg;
}

function parseJsonResponse(raw: string): PromptResponse {
	const jsonMatch = raw.match(/\{[\s\S]*\}/);
	if (!jsonMatch) {
		return {
			improvedPrompt: raw.trim(),
			suggestions: [],
			reasoning: '',
		};
	}

	try {
		const parsed = JSON.parse(jsonMatch[0]);
		return {
			improvedPrompt: parsed.improvedPrompt || raw.trim(),
			suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
			reasoning: parsed.reasoning || '',
		};
	} catch {
		return {
			improvedPrompt: raw.trim(),
			suggestions: [],
			reasoning: '',
		};
	}
}

export class APIClient {
	constructor(private configManager: ConfigManager) {}

	async improvePrompt(request: PromptRequest): Promise<PromptResponse> {
		this.configManager.refreshConfig();

		const model = request.model.toLowerCase();
		switch (model) {
			case 'openai':
				return this.callOpenAI(request);
			case 'anthropic':
				return this.callAnthropic(request);
			case 'gemini':
				return this.callGemini(request);
			default:
				throw new Error(`Unsupported model: ${model}. Use openai, anthropic, or gemini.`);
		}
	}

	private async callOpenAI(request: PromptRequest): Promise<PromptResponse> {
		const apiKey = this.configManager.getOpenAIApiKey();
		if (!apiKey) {
			throw new Error('OpenAI API key not configured. Open PromptFix to add one.');
		}

		const response = await fetch('https://api.openai.com/v1/chat/completions', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Authorization': `Bearer ${apiKey}`,
			},
			body: JSON.stringify({
				model: 'gpt-4o-mini',
				messages: [
					{ role: 'system', content: SYSTEM_PROMPT },
					{ role: 'user', content: buildUserMessage(request) },
				],
				temperature: this.configManager.getModelTemperature(),
				max_tokens: 1500,
			}),
		});

		if (!response.ok) {
			const err = await response.json().catch(() => ({})) as Record<string, any>;
			throw new Error(err?.error?.message || `OpenAI API returned ${response.status}`);
		}

		const data = await response.json() as Record<string, any>;
		const content: string = data?.choices?.[0]?.message?.content || '';
		return parseJsonResponse(content);
	}

	private async callAnthropic(request: PromptRequest): Promise<PromptResponse> {
		const apiKey = this.configManager.getAnthropicApiKey();
		if (!apiKey) {
			throw new Error('Anthropic API key not configured. Open PromptFix to add one.');
		}

		const response = await fetch('https://api.anthropic.com/v1/messages', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'x-api-key': apiKey,
				'anthropic-version': '2023-06-01',
			},
			body: JSON.stringify({
				model: 'claude-3-5-sonnet-20241022',
				max_tokens: 1500,
				system: SYSTEM_PROMPT,
				messages: [
					{ role: 'user', content: buildUserMessage(request) },
				],
			}),
		});

		if (!response.ok) {
			const err = await response.json().catch(() => ({})) as Record<string, any>;
			throw new Error(err?.error?.message || `Anthropic API returned ${response.status}`);
		}

		const data = await response.json() as Record<string, any>;
		const content: string = data?.content?.[0]?.text || '';
		return parseJsonResponse(content);
	}

	private async callGemini(request: PromptRequest): Promise<PromptResponse> {
		const apiKey = this.configManager.getGeminiApiKey();
		if (!apiKey) {
			throw new Error('Gemini API key not configured. Open PromptFix to add one.');
		}

		const response = await fetch(
			`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
			{
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					contents: [
						{ parts: [{ text: SYSTEM_PROMPT + '\n\n' + buildUserMessage(request) }] },
					],
					generationConfig: {
						temperature: this.configManager.getModelTemperature(),
						maxOutputTokens: 1500,
					},
				}),
			},
		);

		if (!response.ok) {
			const err = await response.json().catch(() => ({})) as Record<string, any>;
			throw new Error(err?.error?.message || `Gemini API returned ${response.status}`);
		}

		const data = await response.json() as Record<string, any>;
		const content: string = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
		return parseJsonResponse(content);
	}
}
