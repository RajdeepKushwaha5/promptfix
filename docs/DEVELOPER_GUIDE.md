# PromptFix - Developer Guide

## Architecture Overview

```
User (VS Code)
    ↓
Extension (extension.ts)
    ↓
Commands & Event Handlers
    ↓
Webview Panel (webviewPanel.ts)
    ↓
HTML/CSS/JS UI (htmlContent.ts)
    ↓
PromptEnhancer (promptEnhancer.ts)
    ↓
APIClient (apiClient.ts)
    ↓
AI Models (OpenAI / Anthropic / Gemini)
```

## File-by-File Explanation

### 1. **src/extension.ts** - The Entry Point
**Purpose**: Registers commands and initializes the extension

**Key Functions**:
- `activate()` - Called when extension starts
  - Creates instances of ConfigManager and PromptEnhancer
  - Registers 3 commands with VS Code
  - Sets up event subscriptions

- `deactivate()` - Cleanup when extension stops

**Commands Registered**:
```typescript
'promptfix.improvePrompt'          // Main UI
'promptfix.openSettings'           // Quick settings access
'promptfix.improveFromSelection'   // Context menu usage
```

**Flow**: 
1. User executes command (e.g., via Ctrl+Shift+P)
2. Extension detects and calls registered command handler
3. Handler creates/shows webview or performs action

### 2. **src/configManager.ts** - Configuration Handler
**Purpose**: Manages all settings and API key access

**Key Methods**:
```typescript
getSelectedModel()           // Get currently selected AI model
getApiKey(model)             // Get API key for specific model
isApiKeyConfigured(model)    // Check if API key is set
getIncludeCodeContext()      // Check if code context is enabled
getModelTemperature()        // Get creativity level (0-2)
```

**How It Works**:
1. Gets settings from VS Code's configuration system
2. Validates API keys before use
3. Provides centralized access to all settings
4. Automatically syncs with VS Code settings changes

**Important**: API keys are stored securely in VS Code's settings, encrypted on Windows/Mac

### 3. **src/types.ts** - TypeScript Interfaces
**Purpose**: Defines data structures for type safety

**Key Types**:
```typescript
PromptRequest {
  userPrompt: string         // What user wants improved
  codeContext?: string       // Optional selected code
  model: string              // Which AI model to use
}

PromptResponse {
  improvedPrompt: string     // The result
  suggestions: string[]      // What changed and why
  reasoning: string          // Explanation
}
```

### 4. **src/promptEnhancer.ts** - Prompt Logic
**Purpose**: Orchestrates the prompt improvement process

**Key Methods**:
```typescript
async improvePrompt(userPrompt, codeContext)
// Main method that:
// 1. Validates input
// 2. Gets API key
// 3. Calls APIClient
// 4. Returns improved prompt

getAvailableModels()
// Returns list of supported models with their status
```

**Error Handling**:
- Checks if API key is configured before proceeding
- Validates user input (not empty, trimmed)
- Catches and formats API errors for display

### 5. **src/apiClient.ts** - API Integrations
**Purpose**: Communicates with three different AI providers

**Structure**:
```typescript
improvePrompt(request)  // Routes to correct AI model
  → improveWithOpenAI()      // For OpenAI GPT
  → improveWithAnthropic()   // For Claude
  → improveWithGemini()      // For Google Gemini
```

**Each Method**:
1. Gets API key from ConfigManager
2. Constructs system prompt (instructions for AI)
3. Creates user prompt (what to improve)
4. Makes HTTP request with proper headers
5. Parses JSON response
6. Extracts improved prompt, suggestions, reasoning
7. Returns formatted PromptResponse

**System Prompt** (sent to all models):
```
You are an expert AI prompt engineer.
Transform vague prompts into clear, detailed instructions.
Consider:
- Clarity and specificity
- Output format
- Constraints
- Relevant examples
```

### 6. **src/webviewPanel.ts** - UI Manager
**Purpose**: Creates and manages the VS Code webview panel

**Key Methods**:
```typescript
show(selectedText?)        // Create/show webview
handleWebviewMessage()     // Process messages from UI
handleImprovePrompt()      // Call API and return results
insertAtCursor()           // Insert text at editor cursor
```

**Message Handling**:
```typescript
// Messages from UI:
'improvePrompt'    → Call API
'copyToClipboard'  → Copy result to clipboard
'insertAtCursor'   → Insert result at cursor
'setModel'         → Change selected AI model
'getModels'        → Return available models
```

**Webview Lifecycle**:
1. User opens command → `show()` creates webview
2. Webview initialization → Loading UI
3. User interaction → `handleWebviewMessage()` process
4. Results returned → UI displays them
5. Optional: Copy or insert results
6. Panel closed → `dispose()` cleanup

### 7. **src/htmlContent.ts** - UI & Styling
**Purpose**: Provides the complete HTML/CSS/JavaScript for webview

**Sections**:
1. **HTML Structure**:
   - Header with branding
   - Model selector dropdown
   - Prompt input field
   - Code context checkbox
   - Buttons for actions
   - Results section (hidden initially)
   - Error and notification containers

2. **CSS Styling**:
   - VS Code theme variables (background, foreground, borders)
   - Responsive layout
   - Dark theme compatible
   - Loading spinner animation
   - Notification slide-in animation

3. **JavaScript Functionality**:
   - Event listeners for buttons and input
   - Message communication with extension
   - Result display and formatting
   - Copy to clipboard
   - Error handling and display

**Key JavaScript Event Handlers**:
```javascript
improveBtn.click()      → Send prompt to extension
copyBtn.click()         → Copy result to clipboard
insertBtn.click()       → Insert result at cursor
modelSelect.change()    → Change AI model
includeContext.change() → Toggle code context
```

**Communication with Extension**:
```javascript
// UI sends to extension:
vscode.postMessage({
  command: 'improvePrompt',
  userPrompt: text,
  codeContext: code
})

// Extension sends back:
window.addEventListener('message', (event) => {
  // Handle: resultReady, error, loading, modelsReady
})
```

## Data Flow Examples

### Example 1: Basic Prompt Improvement
```
User enters "fix this" → 
Click "Improve Prompt" → 
JS sends message to webview → 
webviewPanel.handleWebviewMessage() → 
promptEnhancer.improvePrompt() → 
apiClient.improveWithOpenAI() → 
API Request to OpenAI → 
Parse response → 
Send result back to webview → 
Display improved prompt in UI
```

### Example 2: Selection-Based Improvement
```
User selects code → 
Right-click context menu → 
improveFromSelection command → 
webviewPanel.show(selectedText) → 
htmlContent loads with code preview → 
User adds prompt → 
... (same as Example 1)
```

### Example 3: Model Change
```
User selects "Claude" from dropdown → 
JS sends {command: 'setModel', model: 'anthropic'} → 
configManager.setSelectedModel('anthropic') → 
Next improvement uses Claude API
```

## Adding New Features

### To Add a New AI Model:

1. **Update package.json**:
```json
"promptfix.modelName": {
  "type": "string",
  "description": "Your API key"
}
```

2. **Add to ConfigManager** (src/configManager.ts):
```typescript
getModelNameApiKey(): string { ... }
```

3. **Add to APIClient** (src/apiClient.ts):
```typescript
private async improveWithModelName(request): Promise<PromptResponse> {
  // Implement API call
}

// Add to switch statement:
case 'modelname':
  return this.improveWithModelName(request);
```

4. **Update UI** (src/htmlContent.ts):
```html
<option value="modelname">Model Display Name</option>
```

### To Customize the Prompt Improvement:

Edit the system prompt in src/apiClient.ts (in each model's method):
```typescript
const systemPrompt = `You are... [customize here]`
```

### To Change UI Appearance:

Edit CSS in src/htmlContent.ts between `<style>` tags

## Testing Tips

### Manual Testing:
1. Press F5 to start debug mode
2. Open command palette in new window (Ctrl+Shift+P)
3. Type "PromptFix" and try commands
4. Enter sample prompts and verify results

### Debug Output:
- Check "Debug Console" in VS Code
- Look for console.log() statements
- Check for errors in Output panel (select "PromptFix")

### Testing Different Models:
1. Get API keys for all three models
2. Add them to VS Code settings
3. Use the dropdown to switch models
4. Verify each responds correctly

## Common Issues & Solutions

### Issue: "Cannot find module 'vscode'"
**Solution**: TypeScript is missing type definitions
```bash
npm install @types/vscode
npm run compile
```

### Issue: Webview shows blank/white
**Solution**: Check browser console (F12 in webview)
```typescript
// Add logging:
console.log('Message received:', message);
```

### Issue: API returns 401 error
**Solution**: API key is invalid or expired
- Check in Settings → find API key
- Try getting a new key from AI provider
- Verify no extra spaces in key

### Issue: Extension loads but commands don't appear
**Solution**: Reload VS Code
```
Ctrl+Shift+P → Developer: Reload Window
```

## Code Quality & Best Practices Used

✅ **Type Safety**: Everything typed with TypeScript
✅ **Error Handling**: Try-catch blocks with user messages
✅ **Separation of Concerns**: Each file has single responsibility
✅ **Configuration**: Externalized in VS Code settings
✅ **Security**: API keys never logged, used only in API calls
✅ **Accessibility**: UI supports keyboard navigation
✅ **Comments**: Complex logic explained
✅ **Validation**: User input checked before processing

## Performance Considerations

- **API Calls**: Made only when user clicks "Improve" button
- **Webview**: Use `retainContextWhenHidden` for faster reopening
- **Message Passing**: Minimal data sent between UI and extension
- **Compilation**: TypeScript compiled to optimized JavaScript

## Security Considerations

✅ **API Keys**: Only stored locally, never transmitted elsewhere
✅ **Sandbox**: Webview runs in VS Code's security sandbox
✅ **User Input**: No eval or dynamic code execution
✅ **HTTPS**: All API calls use HTTPS encryption
✅ **No Logging**: User code/prompts never logged

---

## Quick Reference

**To run locally**:
```bash
npm run compile     # Build
npm run watch      # Watch mode
npm run lint       # Check code
npm test           # Run tests
F5                 # Launch debug
```

**To publish**:
```bash
npm run vscode:prepublish
vsce publish
```

**Configuration locations**:
- Settings: VS Code → Settings → search "promptfix"
- Commands: package.json → contributes.commands
- UI: src/htmlContent.ts

**File sizes** (approximate):
- extension.ts: 50 lines
- configManager.ts: 60 lines
- promptEnhancer.ts: 40 lines
- apiClient.ts: 200+ lines (3 API implementations)
- webviewPanel.ts: 100 lines
- htmlContent.ts: 400+ lines (HTML, CSS, JS)

---

That's it! You now understand how PromptFix works. Happy coding! 🎉
