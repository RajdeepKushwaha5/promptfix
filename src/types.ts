export interface PromptRequest {
	userPrompt: string;
	codeContext?: string;
	model: string;
	temperature?: number;
	intent?: string;
	framework?: string;
	detectedContext?: string;
}

export interface PromptResponse {
	improvedPrompt: string;
	suggestions: string[];
	reasoning: string;
	intent?: string;
	framework?: string;
	tokenEstimate?: number;
}

export interface MessageData {
	type: string;
	payload?: any;
}

export interface WebviewMessage {
	command: string;
	data?: any;
}

export interface UserFeedback {
	promptId: string;
	timestamp: number;
	helpful: boolean;
	rating?: number; // 1-5
	comment?: string;
	intent?: string;
}

export interface SavedPrompt {
	id: string;
	name: string;
	prompt: string;
	intent: string;
	framework?: string;
	timestamp: number;
	rating?: number;
}
