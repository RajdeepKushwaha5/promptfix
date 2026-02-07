# PromptFix - How to Test the Extension

## 🚀 Quick Start (5 Minutes)

The extension is **fully built and ready to test**! Here's how:

### Step 1: Open the Project in VS Code
```bash
# Option A: Using command line
cd d:\promptfix
code .

# Option B: Using VS Code
- File → Open Folder → Select "d:\promptfix"
```

### Step 2: Launch the Extension in Debug Mode
1. Press **F5** on your keyboard
   - VS Code will compile and launch a new window with the extension active
2. Wait for the "Extension Host" to start (watch the Debug Console)
3. You'll see a new VS Code window open - this has PromptFix activated ✅

### Step 3: Configure an API Key (Important!)
1. In the **new VS Code window** that opened:
2. Open Settings: **Ctrl+,** (Ctrl+Comma)
3. Search for: **promptfix**
4. You'll see these settings:
   - `promptfix.selectedModel` - Choose your model
   - `promptfix.openaiApiKey` - Add your OpenAI key
   - `promptfix.anthropicApiKey` - Add Claude key (optional)
   - `promptfix.geminiApiKey` - Add Gemini key (optional)

5. **Add at least one API key**:
   - Get OpenAI key: https://platform.openai.com/api-keys
   - Get Claude key: https://console.anthropic.com/
   - Get Gemini key: https://makersuite.google.com/app/apikey

### Step 4: Test the Extension
Now you're ready to test!

#### Test 1: Basic Prompt Improvement
1. Open the Command Palette: **Ctrl+Shift+P**
2. Type: **promptfix improve**
3. Click on "PromptFix: Improve Prompt for AI"
4. A new panel will open with a form
5. Try this prompt: **"fix this"**
6. Click the **"Improve Prompt"** button
7. Watch it process (you'll see a loading spinner)
8. See the improved prompt, suggestions, and reasoning ✅

#### Test 2: With Code Context
1. Create or open a code file (JavaScript, Python, etc.)
2. Select some code (any snippet)
3. **Right-click** on the selected code
4. Choose: **"PromptFix: Improve Selected Code Prompt"**
5. The webview will open with your code included
6. Enter a prompt: **"optimize this function"**
7. Check the "Include code context" checkbox
8. Click **"Improve Prompt"**
9. See how the code context helps the AI improve the prompt ✅

#### Test 3: Copy and Insert
1. After getting improved results, try:
   - **Copy button** - Copies to your clipboard, paste it anywhere
   - **Insert at Cursor** - If editor is active, inserts prompt at cursor position

#### Test 4: Model Switching
1. In the PromptFix panel, find the **"AI Model"** dropdown
2. Switch to a different model (if you configured more than one)
3. Try improving another prompt
4. Settings update immediately ✅

## 🐛 Debugging Tips

### If Something Doesn't Work:

#### Extension doesn't open in debug mode
**Try**:
1. Close the extension window (if it opened)
2. Press Ctrl+K Ctrl+W to close the terminal in main window
3. Press F5 again
4. Wait 10-15 seconds for compilation

#### "API key not configured" error
**Do This**:
1. Make sure you opened Settings in the **extension window** (the new one)
2. Settings need to be in that window, not the main VS Code
3. Search "promptfix" and add the key

#### Webview shows blank/white
**Try**:
1. Press Ctrl+Shift+I to open Developer Tools
2. Check the console for errors
3. Try refreshing (Ctrl+R)

#### Button clicks don't work
**Check**:
1. Look at "Debug Console" in the main VS Code window
2. Any JavaScript errors will show there
3. Try opening Command Palette again (Ctrl+Shift+P)

### Viewing Debug Output
1. In the **main VS Code** window (not the extension window)
2. Look at the "Debug Console" tab
3. You'll see `console.log()` outputs from the extension
4. Errors will appear in red here

## 📋 What to Test

### Essential Tests
- ✅ Open PromptFix panel
- ✅ Enter a prompt and improve it
- ✅ Copy improved prompt
- ✅ Insert at cursor
- ✅ Switch AI models
- ✅ Select code and use context
- ✅ Get error handling (try without API key)

### Optional Tests
- Try different prompts
- Test each AI model (if keys configured)
- Try with different code samples
- Toggle code context on/off
- Adjust temperature setting

## 📊 Expected Behavior

### When You Click "Improve Prompt":
1. **Loading state** - Spinner shows while waiting
2. **API call** - Request sent to AI provider
3. **Processing** - Usually takes 5-15 seconds
4. **Results** - Three sections appear:
   - 📝 Improved Prompt (the result)
   - 💡 Key Changes (what changed)
   - 🎯 Why These Changes? (reasoning)

### Example Result:
```
Original: "write a function"

Improved Prompt:
"Write a function that validates email addresses. 
It should return true for valid emails, false otherwise. 
Include proper error handling for edge cases. 
Add JSDoc comments explaining parameters and return values."

Key Changes:
✓ Added specific purpose (email validation)
✓ Specified expected output
✓ Mentioned edge cases
✓ Requested documentation

Why These Changes?
Makes the request more specific and actionable for the AI.
```

## 🎓 Learning Path

### First Time Using:
1. Test basic prompt improvement
2. See how PromptFix transforms vague prompts
3. Try copying results
4. Look at suggestions to understand improvements

### Getting Comfortable:
1. Try with your own code
2. Test each configured AI model
3. Experiment with different prompt styles
4. Review the suggestions to learn better prompting

### Advanced Use:
1. Adjust temperature for different use cases
2. Toggle code context on/off
3. Compare results between AI models
4. Create your own prompt patterns

## 🚨 Common Issues & Quick Fixes

| Issue | Fix |
|-------|-----|
| "API key not configured" | Add key in Settings (Ctrl+,) in extension window |
| Webview doesn't load | Close panel, press Escape, try again |
| Button doesn't respond | Wait 5 seconds, then click again |
| No results show | Check Debug Console, try different prompt |
| "Cannot connect to API" | Check internet, verify API key is correct |
| Extension doesn't activate | Press F5 again, wait longer |

## 📁 File Locations

**If you need to inspect files in the extension**:
- Source code: `src/` folder
- Compiled code: `out/` folder
- Configuration: `package.json`
- Documentation: `README.md`, `QUICKSTART.md`, `DEVELOPER_GUIDE.md`

## ✅ Success Checklist

After following these steps, you should have:
- [ ] Extension loaded in debug mode (F5)
- [ ] At least one API key configured
- [ ] Successfully improved a prompt
- [ ] Copied/inserted results
- [ ] Tested with code context
- [ ] Tried at least 2 different prompts

## 🎉 You're All Set!

The extension is fully functional and ready to use. Enjoy testing PromptFix!

### Need More Help?
- Check `README.md` for full documentation
- See `QUICKSTART.md` for 5-minute guide
- Read `DEVELOPER_GUIDE.md` for technical details

---

**Happy Testing!** 🚀

If you find any issues while testing, check the Debug Console and review the error messages - they'll tell you exactly what needs to be fixed.
