# Change Log

All notable changes to the "PromptFix" extension will be documented in this file.

## [0.1.0] - 2026-02-07

### Added
- **Sidebar Chat Panel** - Full chat-style interface in the Activity Bar (like Copilot)
- **Intent Detection Engine** - Automatically detects 8 intent types: debugging, testing, optimization, refactoring, documentation, formatting, implementation, explanation
- **Framework Detector** - Detects language, framework, test framework, and build tool from your project
- **Smart Context Collector** - Gathers imports, tests, and config files for richer prompts
- **API Key Setup** - In-sidebar key setup with SecretStorage for secure encrypted storage
- **Logo & Branding** - Custom extension icon in Activity Bar and marketplace

### Changed
- Replaced old webview panel with sidebar WebviewViewProvider
- Unified SYSTEM_PROMPT across all AI providers (single source of truth)
- Updated AI models: GPT-4o-mini, Claude 3.5 Sonnet, Gemini 1.5 Flash
- Redesigned UI with responsive layout, result cards, intent badges, confidence tags
- Improved error handling with specific provider error messages
- Each result now has unique ID (Copy/Insert works on any result, not just the last one)

### Removed
- Old webview panel approach (webviewPanel.ts, htmlContent.ts, apiKeyUIGenerator.ts, promptTemplates.ts)
- All emoji usage from source code and UI

## [0.0.1] - 2024

### Added
- Initial release of PromptFix
- Core prompt improvement with OpenAI, Anthropic, and Gemini
- Basic webview panel interface
- API key management via VS Code settings
- Copy to clipboard and insert at cursor