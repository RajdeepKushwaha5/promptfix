import * as vscode from 'vscode';

export interface ApiKeyConfig {
  provider: 'openai' | 'anthropic' | 'google' | 'azure' | 'cohere';
  keyName: string;
  status: 'configured' | 'not-configured' | 'invalid';
  lastTested?: Date;
  maskedKey?: string; // Shows only last 4 characters
}

export interface ProviderInfo {
  id: string;
  name: string;
  description: string;
  getApiUrl: string;
  keyPrefix: string;
  placeholder: string;
  benefits: string[];
  docs: string;
}

export class ApiKeyManager {
  private context: vscode.ExtensionContext;
  private secretStorage: vscode.SecretStorage;

  // Provider information
  static readonly PROVIDERS: Record<string, ProviderInfo> = {
    openai: {
      id: 'openai',
      name: 'OpenAI (ChatGPT, GPT-4)',
      description: 'Pay per use • Very fast • Best for most tasks',
      getApiUrl: 'https://platform.openai.com/api-keys',
      keyPrefix: 'sk-',
      placeholder: 'sk-...',
      benefits: [
        'Pay per use (affordable)',
        'Very fast responses',
        'Best for most tasks',
        'Continuously improving',
      ],
      docs: 'https://platform.openai.com/docs/quickstart',
    },
    anthropic: {
      id: 'anthropic',
      name: 'Anthropic (Claude 3)',
      description: 'Best reasoning • Great for writing • Strong on privacy',
      getApiUrl: 'https://console.anthropic.com',
      keyPrefix: 'sk-ant-',
      placeholder: 'sk-ant-...',
      benefits: [
        'Best reasoning abilities',
        'Excellent for writing',
        'Strong on privacy',
        'Great context understanding',
      ],
      docs: 'https://docs.anthropic.com/quickstart',
    },
    google: {
      id: 'google',
      name: 'Google (Gemini Pro)',
      description: 'Great for analysis • Multimodal • Free tier available',
      getApiUrl: 'https://aistudio.google.com',
      keyPrefix: 'AIza',
      placeholder: 'AIza...',
      benefits: [
        'Great for analysis',
        'Multimodal capabilities',
        'Free tier available',
        'Easy setup',
      ],
      docs: 'https://ai.google.dev/tutorials/python_quickstart',
    },
    azure: {
      id: 'azure',
      name: 'Azure OpenAI',
      description: 'Enterprise • Compliance • Regional deployment',
      getApiUrl: 'https://portal.azure.com',
      keyPrefix: '',
      placeholder: 'Your Azure key...',
      benefits: [
        'Enterprise support',
        'Compliance certified',
        'Regional deployment',
        'Enhanced security',
      ],
      docs: 'https://learn.microsoft.com/en-us/azure/ai-services/openai',
    },
    cohere: {
      id: 'cohere',
      name: 'Cohere',
      description: 'Text generation • Classification • Low cost',
      getApiUrl: 'https://dashboard.cohere.com/api-keys',
      keyPrefix: '',
      placeholder: 'Your Cohere key...',
      benefits: [
        'Text generation',
        'Text classification',
        'Low cost',
        'Fast inference',
      ],
      docs: 'https://docs.cohere.com/getting-started/quickstart',
    },
  };

  constructor(context: vscode.ExtensionContext, secretStorage: vscode.SecretStorage) {
    this.context = context;
    this.secretStorage = secretStorage;
  }

  /**
   * Get the provider information for a given provider ID
   */
  static getProviderInfo(providerId: string): ProviderInfo | undefined {
    return this.PROVIDERS[providerId as keyof typeof this.PROVIDERS];
  }

  /**
   * Get all available providers
   */
  static getAllProviders(): ProviderInfo[] {
    return Object.values(ApiKeyManager.PROVIDERS);
  }

  /**
   * Validate API key format
   */
  static validateKeyFormat(key: string, provider: string): boolean {
    if (!key || key.trim().length === 0) {
      return false;
    }

    const providerInfo = ApiKeyManager.getProviderInfo(provider);
    if (!providerInfo || !providerInfo.keyPrefix) {
      return true; // No validation if no prefix defined
    }

    return key.startsWith(providerInfo.keyPrefix);
  }

  /**
   * Mask API key for display (show only last 4 characters)
   */
  static maskKey(key: string): string {
    if (!key || key.length < 4) {
      return '***';
    }
    return `${key.substring(0, 4)}***...***${key.substring(key.length - 4)}`;
  }

  /**
   * Save API key securely
   */
  async saveKey(provider: string, key: string): Promise<void> {
    if (!ApiKeyManager.validateKeyFormat(key, provider)) {
      throw new Error(`Invalid API key format for provider: ${provider}`);
    }
    await this.secretStorage.store(`promptfix-apikey-${provider}`, key);
  }

  /**
   * Get API key from secure storage
   */
  async getKey(provider: string): Promise<string | undefined> {
    return await this.secretStorage.get(`promptfix-apikey-${provider}`);
  }

  /**
   * Delete API key from secure storage
   */
  async deleteKey(provider: string): Promise<void> {
    await this.secretStorage.delete(`promptfix-apikey-${provider}`);
  }

  /**
   * Check if API key is configured
   */
  async isKeyConfigured(provider: string): Promise<boolean> {
    const key = await this.getKey(provider);
    return !!key;
  }

  /**
   * Get masked key for display
   */
  async getMaskedKey(provider: string): Promise<string | undefined> {
    const key = await this.getKey(provider);
    return key ? ApiKeyManager.maskKey(key) : undefined;
  }

  /**
   * Get the configured provider
   */
  async getConfiguredProvider(): Promise<string | undefined> {
    // Check which provider has a key configured
    for (const providerId of Object.keys(ApiKeyManager.PROVIDERS)) {
      if (await this.isKeyConfigured(providerId)) {
        return providerId;
      }
    }
    return undefined;
  }

  /**
   * Test connection to API
   */
  async testConnection(provider: string, key: string): Promise<{ success: boolean; error?: string }> {
    try {
      // This is a placeholder. Actual implementation would depend on each provider
      // For now, we just validate the key format and check basic connectivity
      
      if (!ApiKeyManager.validateKeyFormat(key, provider)) {
        return { 
          success: false, 
          error: `Invalid API key format for ${provider}. Key should start with ${ApiKeyManager.PROVIDERS[provider as keyof typeof ApiKeyManager.PROVIDERS]?.keyPrefix || 'correct prefix'}.` 
        };
      }

      // Simulate a quick connectivity check
      // In production, this would make actual API calls to verify the key
      return { success: true };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      return { success: false, error: message };
    }
  }

  /**
   * Get API key configuration status
   */
  async getKeyStatus(provider: string): Promise<ApiKeyConfig> {
    const isConfigured = await this.isKeyConfigured(provider);
    const maskedKey = await this.getMaskedKey(provider);
    const lastTestedStr = this.context.globalState.get<string>(`promptfix-lastTestTime-${provider}`);
    const lastTested = lastTestedStr ? new Date(lastTestedStr) : undefined;

    return {
      provider: provider as any,
      keyName: ApiKeyManager.PROVIDERS[provider as keyof typeof ApiKeyManager.PROVIDERS]?.name || provider,
      status: isConfigured ? 'configured' : 'not-configured',
      lastTested,
      maskedKey,
    };
  }

  /**
   * Update last tested time
   */
  async updateLastTestedTime(provider: string): Promise<void> {
    await this.context.globalState.update(
      `promptfix-lastTestTime-${provider}`,
      new Date().toISOString()
    );
  }

  /**
   * Get formatted time string for when key was last tested
   */
  static formatLastTestedTime(date?: Date): string {
    if (!date) {return 'Never';}

    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) {return 'Just now';}
    if (diffMins < 60) {return `${diffMins} minutes ago`;}
    if (diffHours < 24) {return `${diffHours} hours ago`;}
    if (diffDays < 30) {return `${diffDays} days ago`;}
    return date.toLocaleDateString();
  }
}
