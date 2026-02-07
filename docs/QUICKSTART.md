# PromptFix - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install PromptFix
- Launch VS Code
- Open Extensions (Ctrl+Shift+X)
- Search for "PromptFix"
- Click "Install"

### 2. Get Your API Keys (Choose at least one)

#### Option A: OpenAI (Recommended for most users)
1. Go to https://platform.openai.com/api-keys
2. Sign up or log in to your OpenAI account
3. Click "Create new secret key"
4. Copy the key

#### Option B: Anthropic Claude
1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Navigate to API Keys
4. Create a new key and copy it

#### Option C: Google Gemini
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API key"
4. Copy the key

### 3. Configure API Keys in VS Code
1. Open VS Code Settings (Ctrl+, or Cmd+,)
2. Search for "promptfix"
3. Find the API key setting for your chosen model
4. Paste your API key
5. Save (Ctrl+S)

### 4. Start Using PromptFix

#### Method 1: Simple Prompt Improvement
1. Press Ctrl+Shift+P (Cmd+Shift+P on Mac)
2. Type "PromptFix: Improve Prompt for AI"
3. Enter your prompt (e.g., "fix this code")
4. Click "Improve Prompt"
5. Get back a professional, detailed prompt
6. Click "Copy" or "Insert at Cursor"

#### Method 2: With Code Context
1. Select some code in your editor
2. Right-click and choose "PromptFix: Improve Selected Code Prompt"
3. OR: Press Ctrl+Shift+P → "PromptFix: Improve Selected Code Prompt"
4. Enter your prompt
5. Check the "Include code context" checkbox
6. Click "Improve Prompt"

## 📋 Common Prompts to Try

### Code Quality
- "review this code" → "Review the code for bugs, security issues, and performance problems. Explain any issues found."

### Testing
- "write tests" → "Write comprehensive unit tests covering all edge cases and error scenarios."

### Documentation
- "explain this" → "Explain this code in detail, describing purpose, logic, and design patterns used."

### Optimization
- "make it faster" → "Optimize this code for performance while maintaining readability. Explain the changes."

### Best Practices
- "improve this code" → "Refactor this code to follow best practices. Include explanation of improvements."

## ⚙️ Configuration Options

Open Settings (Ctrl+,) and search "promptfix" to see:

- **selectedModel**: Which AI model to use (openai, anthropic, gemini)
- **API Keys**: Your authentication keys for each service
- **includeCodeContext**: Whether to include selected code automatically
- **modelTemperature**: How creative the AI should be (0=focused, 2=creative)

## 🎓 Pro Tips

### Tip 1: Keyboard Shortcuts
- **Ctrl+Shift+P** → Open command palette quickly
- **Ctrl+Enter** in PromptFix panel → Improve your prompt faster
- **Right-click** selected code → Use context menu

### Tip 2: Be Specific
Instead of: "write code"
Write: "I need a function to validate email addresses"

### Tip 3: Include Context
Select relevant code before using PromptFix to give the AI more information about your needs.

### Tip 4: Experiment with Models
- OpenAI: Fast, reliable, best for general tasks
- Claude: Better at complex reasoning
- Gemini: Good free tier, great for experimenting

### Tip 5: Adjust Temperature
- Lower (0-0.7): More focused, consistent results
- Higher (0.7-1.5): More creative suggestions

## 🐛 Troubleshooting

### "API key not configured"
→ Open Settings and add your API key for the selected model

### "Failed to connect to API"
→ Check your internet connection and that your API key is valid

### Extension not showing up
→ Reload VS Code (Ctrl+R) or restart the application

### UI looks weird or slow
→ Update VS Code to the latest version (Help → About)

## 📊 Model Selection Guide

| Model | Speed | Cost | Best For |
|-------|-------|------|----------|
| OpenAI | Very Fast | $ | General purpose, quick improvements |
| Claude | Fast | $$ | Complex analysis, creative work |
| Gemini | Medium | Free tier | Learning, experimentation |

## 🔐 Security Best Practices

✅ DO:
- Keep your API keys private
- Use different keys for different computers if possible
- Monitor your API usage regularly
- Delete unused API keys

❌ DON'T:
- Share your API keys with others
- Commit API keys to version control
- Use the same key across computers with high-risk
- Leave unused API keys active

## 📞 Need Help?

1. **Read the full README** - Ctrl+Shift+P → search "PromptFix" and look at the README
2. **Check Troubleshooting section** - See above
3. **Review Configuration** - Settings > search "promptfix"
4. **Check Extension Output** - View → Output → select "PromptFix" from dropdown

## 🎯 What's Next?

Once you're comfortable with PromptFix:
- Explore different AI models
- Customize temperature settings for different types of tasks
- Use code context to give AI more information
- Create your own templates for common prompt patterns

---

Ready to write better prompts? Open the command palette (Ctrl+Shift+P) and start with "PromptFix: Improve Prompt for AI"!
