# PromptFix Onboarding Experience Design

**Version:** 1.0  
**Status:** Complete Specification  
**Target:** First-time users (2-minute completion)  
**Quality Standard:** GitHub Copilot / VS Code built-in level  

---

## 🎯 Onboarding Philosophy

**Core Principle:** *Show, not Tell*

Users should see PromptFix work before understanding how it works.

- **0-30 seconds:** See the tool in action (real example)
- **30 seconds - 2 minutes:** Understand what it does
- **2 minutes:** Ready for their first real use
- **Ongoing:** Learn advanced features gradually

---

## 📋 Onboarding Principles Applied

Each of the 15 principles is honeycombed throughout this design:

### 1. Instant Value ✅
- Show a working example in 30 seconds
- Real before-after comparison (code improvement)
- No lengthy welcome screen
- Demo available, not forced

### 2. Guided First Use ✅
- Walk through actual workflow once
- "Try it yourself" mini-action
- Real code snippet (from workspace)
- Success confirmation

### 3. Frictionless Setup ✅
- API key optional in onboarding
- Request only when needed
- One-click setup wizard
- "Try demo first" option

### 4. Progressive Learning ✅
- First message: What is it?
- Second message: How to use it?
- Tips appear only when relevant
- Advanced features introduced gradually

### 5. Respect for Experts ✅
- One-click skip entire onboarding
- "Don't show again" button throughout
- Keyboard shortcut discoverable
- No persistent popups

### 6. Contextual Help ✅
- Tips appear in context
- Inline helper text (not popups)
- Hints on actual features when used
- No interruption to workflow

### 7. Clear Mental Model ✅
- "What is PromptFix?" (clearly explained)
- "When do I use it?" (3 scenarios)
- "What won't it do?" (honest limitations)
- "Why should I use it?" (clear value)

### 8. Feedback & Encouragement ✅
- "Great! Let's see your first improvement"
- Success messages after actions
- Celebration after first real use
- Progress indication (1 of 3 steps)

### 9. Error-Safe Learning ✅
- "No API key? No problem. Try demo first"
- Clear recovery steps shown
- Friendly error language
- Always offer next step

### 10. Minimal Visual Noise ✅
- Single-section focus at a time
- Clean modal design
- Respects dark/light theme
- No animation overload

### 11. Time Awareness ✅
- "Complete in < 2 minutes"
- Show progress (Step 1 of 3)
- Estimated time per step
- Fast-track option visible

### 12. Personalization ✅
- Detect programming language
- Show language-specific example
- Ask experience level
- Adapt UI based on preference

### 13. Trust Building ✅
- "Your code never leaves VS Code"
- Privacy statement up front
- "What gets sent to AI? [Details]"
- No hidden data collection

### 14. Long-Term Support ✅
- "Learn more" link prominent
- Documentation easy to find
- "See examples" for each feature
- Help icon always visible

### 15. Quality Standard ✅
- Matches Copilot's onboarding simplicity
- Exceeds most extension onboarding
- Professional appearance
- Feels native to VS Code

---

## 🚀 First-Run Experience Flow

### Overall Timeline
```
Installation → Extension Activation → First-Time Modal → Quick Demo → API Setup → Ready
   (0 sec)        (< 0.5 sec)         (< 1 sec)      (30 sec)    (30 sec)  (2 min)
```

### Decision Tree
```
User launches VS Code
    ↓
PromptFix extension first time?
    ├─ YES → Show Welcome Modal
    │   ├─ "Show demo" → Run Demo Flow
    │   │   └─ API Key? → Setup or Skip
    │   │       └─ Ready (< 2 min)
    │   ├─ "Skip" → Go to Main Panel
    │   │   └─ Ready (< 30 sec)
    │   └─ "Never show again" → No more onboarding
    │
    └─ NO → Normal extension load
        └─ Ready
```

---

## 📲 Detailed Onboarding Flows

### Flow 1: Welcome Modal (First Activation)

**Trigger:** Extension loads for the first time ever  
**Duration:** < 1 second to appear  
**Location:** Center of editor, modal dialog  

#### UI Mockup: Welcome Modal

```
╔═══════════════════════════════════════════════════╗
║          ✨ Welcome to PromptFix ✨               ║
║                                                   ║
║  30-second example showing what this does        ║
║                                                   ║
║  ```javascript                                   ║
║  // BEFORE (your code)                           ║
║  function calc(a, b) {                           ║
║    return a + b;                                 ║
║  }                                               ║
║  ```                                             ║
║                                                   ║
║  ↓ PromptFix improves prompts about your code ↓  ║
║                                                   ║
║  ```                                             ║
║  // IMPROVED PROMPT                              ║
║  "Create a function that takes two numbers as   ║
║   parameters and returns their sum. The         ║
║   function is named 'calc' and uses direct      ║
║   return. Use JavaScript. [File: index.js]"    ║
║  ```                                             ║
║                                                   ║
║  Result? Better AI responses. Always.            ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │  [Try It] [Skip] [Never Show Again]      │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  💡 Keyboard Shortcut: Cmd+Shift+A              ║
║     (All commands available via Ctrl+Shift+P)   ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

#### Copy Strategy

**Title:** "✨ Welcome to PromptFix"
- Simple, emoji for visual warmth
- Clear purpose in title

**Main Message:** "30-second example showing what this does"
- Shows real before/after
- Code example in user's language (detected)
- Visual comparison (side by side format)

**Value Proposition:** "Result? Better AI responses. Always."
- Single sentence
- Clear benefit
- Honest claim

**Button Labels:**
- **[Try It]** - Run quick demo (primary action, blue)
- **[Skip]** - Go to main panel (secondary, gray)
- **[Never Show Again]** - Remove from future (tertiary, subtle)

**Help Line:** "💡 Keyboard Shortcut: Cmd+Shift+A"
- Lowercase, approachable tone
- Shows shortcut without being pushy
- References Command Palette

---

### Flow 2: Quick Demo (30 Seconds)

**Trigger:** User clicks "Try It"  
**Duration:** ~30 seconds  
**Progression:** 3 mini-steps  

#### Step 1: Demo Input (Auto-populated)

```
╔═══════════════════════════════════════════════════╗
║           Step 1 of 3: Watch it Work              ║
║                                                   ║
║  We'll show you how PromptFix improves your      ║
║  prompts about code.                             ║
║                                                   ║
║  ✅ Using code from: index.js                    ║
║  ✅ Language detected: JavaScript                ║
║  ✅ Framework detected: React                    ║
║                                                   ║
║  Your prompt (what you ask):                     ║
║  ┌──────────────────────────────────────────┐   ║
║  │ Create a component that displays a       │   ║
║  │ counter with increment button             │   ║
║  │ [word count: 13] [can improve]            │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  💡 This prompt is vague. PromptFix makes it    ║
║     more specific to your code.                 ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │  [Show Improvement] [Skip Demo] [Cancel]  │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  ⏱ About 30 more seconds                        ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

**Key Elements:**
- Shows detected context (file, language, framework)
- Green checkmarks (all context ready)
- Real example prompt (vague intentionally)
- Hint about vagueness (why improvement needed)
- Clear next action

**Psychology:**
- Checkmarks build confidence ("system ready")
- Honest about prompt quality ("can improve")
- Hint frames the demo purpose

---

#### Step 2: Improvement Preview (Auto-shown)

```
╔═══════════════════════════════════════════════════╗
║          Step 2 of 3: Your Improved Prompt        ║
║                                                   ║
║  See how PromptFix made your prompt better:      ║
║                                                   ║
║  YOUR ORIGINAL:                                  ║
║  ┌──────────────────────────────────────────┐   ║
║  │ Create a component that displays a       │   ║
║  │ counter with increment button             │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  🚀 IMPROVED:                                    ║
║  ┌──────────────────────────────────────────┐   ║
║  │ Create a React component named           │   ║
║  │ 'CounterComponent' that displays a       │   ║
║  │ counter with an increment button. The    │   ║
║  │ component should use the useState hook   │   ║
║  │ to manage the count state. Add proper    │   ║
║  │ PropTypes validation and export as       │   ║
║  │ default.                                 │   ║
║  │                                          │   ║
║  │ [File: components/Counter.jsx]           │   ║
║  │ [Framework: React]                       │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  What changed:                                   ║
║  ✅ Added component name (CounterComponent)     ║
║  ✅ Specified React hooks (useState)             ║
║  ✅ Added PropTypes requirement                  ║
║  ✅ Added file context                           ║
║  ✅ Specific to your project structure          ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │  [See AI Response] [Start Over] [Done]   │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

**Key Elements:**
- Original and improved side-by-side
- Bullet points showing what changed
- "What changed" list (specific improvements)
- Shows metadata (framework, file)

**Psychology:**
- Visual comparison (before/after)
- Explains the improvement (why better)
- Shows AI understands context
- Builds confidence in tool

---

#### Step 3: Ready to Try (Decision Point)

```
╔═══════════════════════════════════════════════════╗
║        Step 3 of 3: Ready for Your First Try?     ║
║                                                   ║
║  You just saw how PromptFix works.               ║
║                                                   ║
║  How to use PromptFix:                           ║
║                                                   ║
║  1. 💭 Write a prompt about your code            ║
║                                                   ║
║  2. 🚀 Click "Improve" (or Cmd+Shift+A)         ║
║                                                   ║
║  3. ✨ See your improved prompt                 ║
║                                                   ║
║  4. 🎯 Send it to AI (Claude, ChatGPT, etc)     ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │         Next: Set Up API Key              │   ║
║  │    (takes 1 minute)                      │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  OR                                              ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │  Skip Setup, Try Demo Mode First          │   ║
║  │  (see improvements without sending to AI) │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  🔒 Privacy Reminder: Your code never           ║
║     leaves VS Code. Only the prompt             ║
║     improves count goes to PromptFix.           ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │  [Set Up Now] [Try Demo] [I'll Do Later] │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

**Key Elements:**
- Simple numbered steps (1-4: workflow)
- Two buttons (API setup or demo mode)
- Privacy reassurance (front and center)
- Option to defer (respect user time)

**Psychology:**
- Numbered steps = clear path
- Two options = user control
- Privacy statement builds trust
- "I'll Do Later" = no guilt

---

### Flow 3: API Key Setup (Optional, Triggered if Needed)

**Trigger:** User clicks "[Set Up Now]" or needs to send to AI  
**Duration:** ~30-60 seconds  
**Simplified from:** Full API key manager design  

#### Step A: Choose Provider

```
╔═══════════════════════════════════════════════════╗
║    Which AI would you like to use?                ║
║                                                   ║
║  ⭕ OpenAI (ChatGPT)                              ║
║     Fast, capable, well-documented                ║
║     ✓ Recommended                                 ║
║                                                   ║
║  ⭕ Anthropic (Claude)                            ║
║     Excellent reasoning, very smart               ║
║                                                   ║
║  ⭕ Google (Gemini)                               ║
║     Fast responses, good writing                  ║
║                                                   ║
║  ⭕ Azure OpenAI                                  ║
║     For enterprise deployments                    ║
║                                                   ║
║  More options [Cohere, Local, etc.]              ║
║                                                   ║
║  💡 Tip: You can switch providers anytime       ║
║     from PromptFix settings.                     ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │  [Continue] [Back to Demo] [I'll Do Later]│   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

**Copy Strategy:**
- Simple provider list
- One-line description each
- "Recommended" badge on popular option
- "More options" for advanced users
- Help tip (can change later)

---

#### Step B: Get Your API Key

```
╔═══════════════════════════════════════════════════╗
║    Get Your OpenAI API Key                        ║
║                                                   ║
║  1. Open link below in browser (1 click)          ║
║     [🔗 Get API Key from OpenAI]                  ║
║                                                   ║
║  2. Sign in or create account (free)              ║
║                                                   ║
║  3. Create API key in settings                    ║
║     (Detailed screenshot at link above)           ║
║                                                   ║
║  4. Copy the key                                  ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │ Paste your API key here:                 │   ║
║  │ [sk-...........................] Copy    │   ║
║  │                                          │   ║
║  │ 🔒 We'll save it securely in VS Code.   │   ║
║  │    It never leaves your computer.        │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │  [Test Connection] [Skip for Now] [Back] │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  ❓ Having trouble? [See detailed guide]        ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

**Key Elements:**
- External link highlighted (blue, with icon)
- Step-by-step guidance (numbered)
- Paste field (for key)
- "Test Connection" button (build confidence)
- Privacy assurance below field
- Help link for issues

---

#### Step C: Test and Confirm

```
╔═══════════════════════════════════════════════════╗
║    Testing API Key...                             ║
║                                                   ║
║    ⏳ Verifying key with OpenAI...              ║
║                                                   ║
║    (This takes < 2 seconds)                      ║
║                                                   ║
╚═══════════════════════════════════════════════════╝

[After successful test]

╔═══════════════════════════════════════════════════╗
║    ✅ API Key Verified!                           ║
║                                                   ║
║  Great! Your key works.                           ║
║                                                   ║
║  What you can do now:                             ║
║                                                   ║
║  🚀 Use PromptFix to improve prompts              ║
║     Write prompt → Click Improve → Send to AI    ║
║                                                   ║
║  ⚙️  Customize prompt style in                   ║
║     PromptFix settings                           ║
║                                                   ║
║  📚 Learn advanced features                      ║
║     Check Tips while using the extension        ║
║                                                   ║
║  ┌──────────────────────────────────────────┐   ║
║  │         [Start Using PromptFix]          │   ║
║  │    Keyboard: Cmd+Shift+A                 │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  💡 Tip: Try improving a real prompt             ║
║     about your code right now!                   ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

**States:**
- Testing (loading state with spinner)
- Success (green checkmark)
- Failure (friendly error with recovery)

---

### Flow 4: Demo Mode (No API Key)

**Trigger:** User clicks "[Try Demo]" or doesn't want to set up yet  
**Duration:** Ongoing (until API key added)  
**Capability:** Show improvements, don't send to AI  

#### Demo Mode UI

```
╔═══════════════════════════════════════════════════╗
║          Demo Mode: Try PromptFix Free            ║
║                                                   ║
║  See prompt improvements without AI setup.       ║
║  (Real improvements, not just examples)          ║
║                                                   ║
║  📝 Your Prompt:                                 ║
║  ┌──────────────────────────────────────────┐   ║
║  │ Create a function that finds the largest │   ║
║  │ value in an array                        │   ║
║  │                                          │   ║
║  │ [Improve] [AI Feature (Set up key)]      │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  ✨ Improved:                                    ║
║  ┌──────────────────────────────────────────┐   ║
║  │ Create a function named 'findMax' that  │   ║
║  │ takes an array of numbers and returns   │   ║
║  │ the largest value. Handle edge cases    │   ║
║  │ (empty array). Use JavaScript.          │   ║
║  │ [File: utils/array.js]                  │   ║
║  │                                          │   ║
║  │ [Try with AI] [Copy] [Edit]              │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  Ready for AI? Add your API key.                 ║
║  ┌──────────────────────────────────────────┐   ║
║  │ [Add API Key Now]                        │   ║
║  └──────────────────────────────────────────┘   ║
║                                                   ║
║  This demo mode doesn't count toward limits.     ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
```

**Key Elements:**
- Clear "Demo Mode" label
- Same UI as full version
- "Try with AI" button (encourages upgrade)
- Improvements shown (prove value)
- API key button prominent but not pushy
- Honest about limitations

---

### Flow 5: First Real Use (After Onboarding)

**Trigger:** User tries PromptFix on real code  
**Duration:** < 30 seconds  
**Goal:** Ensure first experience is successful  

#### Success Flow

```
User selects code with prompt
    ↓
Runs PromptFix (Cmd+Shift+A)
    ↓
💭 Tip appears: "PromptFix is analyzing your code..."
    (fade in, not intrusive)
    ↓
[< 1 second] Shows context detected:
  ✓ Language: JavaScript
  ✓ Framework: React
  ✓ Files: 3 related files
    ↓
[1-2 seconds] Shows improved prompt
    ↓
User sees improvement
    ↓
💬 Tooltip: "Great! Send to AI or edit first."
    ↓
User clicks [Send to AI]
    ↓
✨ Success message: "Your improved prompt was sent!"
    ↓
📱 Shows AI response preparing
```

**Success Message:**

```
╔═════════════════════════╗
║   ✨ Nice!              ║
║                         ║
║  Your improved prompt   ║
║  was sent to AI.        ║
║                         ║
║  Response coming...     ║
╚═════════════════════════╝
```

---

## 💬 Message Library

### At Each Stage

#### Stage 1: Welcome
```
"30-second example showing what this does"
"Result? Better AI responses. Always."
"💡 Keyboard Shortcut: Cmd+Shift+A"
```

#### Stage 2: Demo Running
```
"We'll show you how PromptFix improves your prompts"
"✅ Using code from: index.js"
"✅ Language detected: JavaScript"
"✅ Framework detected: React"
"💡 This prompt is vague. PromptFix makes it more specific to your code."
```

#### Stage 3: Improvement Shown
```
"See how PromptFix made your prompt better:"
"What changed:"
"✅ Added component name"
"✅ Specified React hooks"
"✅ Added PropTypes requirement"
"✅ Added file context"
```

#### Stage 4: Next Steps
```
"You just saw how PromptFix works."
"How to use PromptFix:"
"1. 💭 Write a prompt about your code"
"2. 🚀 Click 'Improve' (or Cmd+Shift+A)"
"3. ✨ See your improved prompt"
"4. 🎯 Send it to AI (Claude, ChatGPT, etc)"
```

#### Stage 5: API Setup
```
"Which AI would you like to use?"
"⭕ OpenAI (ChatGPT) - Fast, capable, well-documented. ✓ Recommended"
"⭕ Anthropic (Claude) - Excellent reasoning, very smart"
"⭕ Google (Gemini) - Fast responses, good writing"
"💡 You can switch providers anytime from PromptFix settings."
```

#### Stage 6: Getting Key
```
"Get Your OpenAI API Key"
"1. Open link below in browser (1 click)"
"2. Sign in or create account (free)"
"3. Create API key in settings"
"4. Copy the key"
"🔒 We'll save it securely in VS Code. It never leaves your computer."
```

#### Stage 7: Testing
```
"Testing API Key..."
"⏳ Verifying key with OpenAI..."
"(This takes < 2 seconds)"

[Success]
"✅ API Key Verified!"
"Great! Your key works."
```

#### Stage 8: Ready
```
"What you can do now:"
"🚀 Use PromptFix to improve prompts"
"⚙️ Customize prompt style in PromptFix settings"
"📚 Learn advanced features"
"💡 Try improving a real prompt about your code right now!"
```

#### Stage 9: First Real Use
```
"✨ Nice!"
"Your improved prompt was sent!"
"Response coming..."
```

---

## 🎨 UI Component Specifications

### Modal Styling (All Onboarding Modals)

**Container:**
- Width: 500px (adapts to smaller screens)
- Max-height: 80% of viewport
- Center on screen
- Blur background
- Smooth fade-in (200ms)

**Header:**
- Font: 24px, bold, VS Code heading color
- Emoji for visual warmth
- Padding: 20px 20px 10px
- Optional subtitle (16px, gray, padding 0 20px 15px)

**Body:**
- Font: 14px, VS Code text color
- Padding: 20px
- Line height: 1.6 (readable)
- Code blocks with syntax highlighting (matching theme)

**Buttons:**
- Container: 20px bottom padding
- Primary button (blue): Rounded, 12px padding, hover effect
- Secondary button (gray): Rounded, 12px padding
- Tertiary button (subtle): Text-only, no background
- Keyboard focus: Visible outline (2px blue)

**Code Examples:**
- Use appropriate syntax highlighting
- Match user's detected language
- Show real examples from workspace when possible

---

## 🎯 Personalization Strategy

### Auto-Detected Information

**1. Programming Language**
- Scan open files
- Detect from workspace root
- Use in all examples

**2. Framework**
- Check package.json, requirements.txt, gradle.build
- Detect from import statements
- Customize examples accordingly

**3. File Structure**
- Understand project layout
- Use real file paths in examples
- Show relevant context

### Adaptation Points

```
If JavaScript detected:
- Show JS example in welcome
- Suggest React/Vue/Node frameworks
- Use JavaScript-specific prompt improvements

If Python detected:
- Show Python example
- Suggest Django/FastAPI frameworks
- Highlight Python-specific patterns

If TypeScript detected:
- Show TS example
- Mention type annotations
- Highlight type-specific improvements

[etc. for all 9 languages]
```

---

## ⏭️ Skip/Return Flows

### User Skips Welcome

**Scenario:** User clicks "[Skip]" on welcome modal

```
Modal closes
    ↓
Main panel shows with blue banner:
"Welcome to PromptFix! 📌"
[Dismiss] [Show Guide Again]
    ↓
User can proceed normally
    ↓
Banner disappears on first full use
```

**Banner Copy:**
```
"Welcome to PromptFix! 📌 Improve prompts → better AI responses.
Key: Cmd+Shift+A. [Dismiss this banner]"
```

---

### User Never Shows Again

**Scenario:** User clicks "[Never Show Again]" on welcome modal

```
Modal closes
    ↓
No welcome shown again
    ↓
If user opens settings → "PromptFix Settings"
    ├─ Show: "Show Onboarding Again" [Button]
    └─ Or: Reset onboarding via right-click menu
```

**Settings Text:**
```
"Onboarding disabled. Learn more or [Show Onboarding Again]"
```

---

### User Leaves Mid-Setup

**Scenario:** User clicks "[I'll Do Later]" on API key step

```
Modal closes
    ↓
Demo Mode enabled automatically
    ↓
Next time PromptFix needs API:
    ├─ Shows friendly reminder
    └─ "Need API key? [Set Up Now]"
    
If user tries sending to AI without key:
    ├─ Shows modal: "Ready to send to AI?"
    ├─ "[Set Up Key]" or "[Try Demo First]"
```

---

## 🔄 Return Paths (If Skipped)

### "Show Onboarding Again" Flow

**Location:** PromptFix Settings Panel

```
PromptFix Settings
├─ General
├─ API Keys
├─ Shortcuts
├─ Help & Learning
│  └─ [Show Welcome Tutorial Again]
│  └─ [Show API Setup Guide]
│  └─ [See Examples]
│  └─ [Open Documentation]
└─ Accessibility
```

**On Click:**
```
User clicks "[Show Welcome Tutorial Again]"
    ↓
Welcome modal appears (same as first time)
    ↓
User can proceed through flow again
```

---

## 🎓 Progressive Learning (After Onboarding)

### Stage 1: First Session (0-5 minutes)
**Only show:** 
- Welcome (done in onboarding)
- How to use (done in onboarding)
- Basic buttons (Improve, Copy, Send)

---

### Stage 2: Second Session (5-30 minutes)
**Introduction:** 
- Keyboard shortcuts
- Context indicators
- Preview sections

**Tooltip:** "Pro tip: Press Cmd+Shift+A to open PromptFix anywhere"

---

### Stage 3: Third Session (30+ minutes)
**Introduction:**
- Customization options
- Multiple providers
- Prompt templates (when available)
- Advanced prompts

**Tooltip:** "Advanced: You can customize prompt style in Settings"

---

### Stage 4: Ongoing
**Based on usage:**
- Tips relevant to user patterns
- Suggestions for underused features
- Help when errors occur

---

## 🛡️ Error Handling During Onboarding

### Error 1: No API Key Entered

**Message:**
```
"Oops! Looks like the API key field is empty.

Where to find it:
1. [Open OpenAI API Keys Page]
2. Sign in with your account
3. Copy the key
4. Paste it here

[Paste Key] [Go Back] [Try Demo Work]"
```

---

### Error 2: Invalid API Key Format

**Message:**
```
"Hmm, that doesn't look like a valid OpenAI key.

OpenAI keys start with 'sk-' and are ~48 characters.

Check:
✓ You copied the whole key
✓ No extra spaces before/after
✓ You're using the right provider (OpenAI)

[Try Again] [Different Provider] [Get Help]"
```

---

### Error 3: API Key Test Failed (Network/Invalid)

**Message:**
```
"We couldn't verify this key. Either:

1. The key isn't valid
2. OpenAI is temporarily unavailable
3. Check your internet connection

[Try Again] [Troubleshoot] [Use Demo Mode]"
```

---

### Error 4: User Closes Modal

**Behavior:**
```
Modal closes on Escape key
    ↓
State saved (which step reached)
    ↓
Next open: "Welcome back! Continue where you left off?"
    ├─ [Continue] → Returns to same step
    └─ [Start Over] → Fresh start
```

---

## 📊 Onboarding Success Metrics

### Adoption Metrics
```
Welcome Shown:         100% (first launch)
Welcome Completed:     Target > 60%
API Setup Completed:   Target > 50%
Demo Mode Used:        Target > 30%
First Real Usage:      Target > 40%
```

### Time Metrics
```
Welcome → Ready:       Target < 2 minutes
API Setup:             Target < 1 minute
Demo Mode:             Target < 30 seconds
First Real Use:        Target < 2 minutes
```

### Satisfaction Metrics
```
"Would use again":     Target > 80%
"Easy to understand":  Target > 85%
"Felt welcome":        Target > 75%
"Confident to proceed": Target > 80%
```

### Retention Metrics
```
Return next day:       Target > 50%
Return next week:      Target > 35%
Active users (30 day): Target > 20%
```

---

## 🎯 Edge Cases & Fallbacks

### Edge Case 1: No Code Files in Workspace

**Scenario:** User opens PromptFix in empty workspace

**Handling:**
```
Demo still shows example
    ↓
Message: "No code detected in workspace yet.
Here's an example with React code."
    ↓
User can still improve prompts
    ↓
Real context will be detected once files added
```

---

### Edge Case 2: Multiple Languages Detected

**Scenario:** Workspace has Python, JavaScript, Go

**Handling:**
```
Ask during onboarding:
"What's your primary language?
○ Python
○ JavaScript
○ Go
○ Mixed languages"
    ↓
Customize examples accordingly
```

---

### Edge Case 3: User Has Multiple VS Code Extensions

**Scenario:** PromptFix conflicts with other extensions

**Handling:**
```
Keyboard shortcut proposal:
If Cmd+Shift+A taken:
    → Auto-detect conflict
    → Suggest alternative (Cmd+Shift+P → PromptFix)
    → Show Command Palette path
    → Allow custom binding
```

---

### Edge Case 4: Offline User

**Scenario:** No internet connection

**Handling:**
```
Welcome shown normally
    ↓
API setup step detects offline
    ↓
Message: "Looks like you're offline.
Once connected, you can set up your API key."
    ↓
Demo mode available (no network needed)
```

---

### Edge Case 5: Very Slow Network

**Scenario:** API test takes > 10 seconds

**Handling:**
```
Testing API Key...
⏳ (spinner)
(Still testing... this is taking longer)
    ↓
After 10 sec: "[Skip Test] [Retry] [Try Later]"
    ↓
User can proceed with untested key
```

---

### Edge Case 6: User Returns After 3 Months

**Scenario:** Onboarded user opens extension after gap

**Handling:**
```
No welcome shown again
    ↓
Soft reminder (banner, not modal):
"Welcome back! Get reacquainted:
[Quick refresher] [Continue normally]"
    ↓
If clicked, shows abbreviated version (30 sec)
    ↓
Dismissible
```

---

## 🎨 Dark/Light Mode Adaptation

### Welcome Modal (Light Mode)
```
Background: #FFFFFF
Text: #1E1E1E (almost black)
Buttons: #0078D4 (VS Code blue)
Accent: #107C10 (green for success)
Code blocks: Light syntax theme
```

### Welcome Modal (Dark Mode)
```
Background: #252527
Text: #CCCCCC
Buttons: #0E639C (darker blue)
Accent: #4EC9B0 (teal for success)
Code blocks: Dark syntax theme
```

**Implementation:**
```typescript
const bgColor = isDarkMode ? '#252527' : '#FFFFFF';
const textColor = isDarkMode ? '#CCCCCC' : '#1E1E1E';
// Apply theme-aware colors
```

---

## ♿ Accessibility During Onboarding

### Keyboard Navigation
```
Tab → Navigate between buttons
Shift+Tab → Previous button
Enter → Activate focused button
Escape → Close modal (saved context)
Alt+A → Quick access to "Try It" button
Alt+S → Quick access to "Skip" button
```

### Screen Reader Support
```
Modal marked as: role="dialog" aria-modal="true"
Title: aria-labelledby="modal-title"
Description: aria-describedby="modal-desc"
Buttons: Proper semantic HTML (<button>)
Code blocks: Wrapped in <pre> with language label
Checkmarks: aria-label="Verified" (not just emoji)
Links: aria-label="Get API Key from OpenAI (opens in new tab)"
```

### Color Contrast
```
Text on background: 7:1 ratio (WCAG AAA)
Button text: 5.5:1 ratio minimum
Code blocks: High contrast maintained
Checkmarks: Not color-only, use text too
```

### Focus Indicators
```
All buttons: Visible 2px outline on focus
Color: Matches or exceeds WCAG AAA
High contrast: Works in all themes
Not removed or made invisible
```

### Text Sizing
```
Base: 14px
Headings: 24px
Buttons: 14px, 12px padding (touch-friendly)
Code: 12px monospace
All text: Scalable (not fixed px heights)
```

---

## 📱 Mobile/Narrow Screen Adaptation

### Screen: < 600px wide

**Welcome Modal:**
```
Width: 90% of screen (min 300px)
Padding: 16px (reduced from 20px)
Font: 13px (readable but compact)
Buttons: Full width, stacked vertically
Code blocks: Horizontal scroll if needed
```

**Example:**
```
╔════════════════════╗
║ Welcome to        ║
║ PromptFix         ║
║                   ║
║ [Example code]    ║
║ (truncated,       ║
║  scrollable)      ║
║                   ║
║ [Try It]          ║
║ [Skip]            ║
║ [Never Show]      ║
╚════════════════════╝
```

---

### Screen: 600-900px wide

**Standard modal width:** 400px
**Padding:** 16px
**Font:** Normal (14px)
**Layout:** Two-column possible, but modal remains single-column

---

### Screen: > 900px wide

**Standard modal width:** 500px
**Padding:** 20px
**Font:** 14px
**Layout:** Code examples can show side-by-side

---

## 🔔 Notification Strategy During Onboarding

### Dismiss Buttons
- Every notification has [X] or [Dismiss]
- No forced popups after first modal
- Errors are modals (must address)
- Tips are banners (dismissible)

### Toast Notifications (Quick Messages)

Only use for:
- "✅ API key verified!"
- "🚀 Key working!"
- "✨ Sent to AI!"
- "⏳ Analyzing your code..."

Never use for:
- Help messages (use modal)
- Errors (use modal)
- Long explanations (use modal)

**Duration:** 3 seconds (unless user hovers)

---

## 📚 Documentation Links During Onboarding

### Placed strategically:

**On Welcome Modal:**
```
Bottom subtle link: "Learn more" (opens docs)
```

**On API Setup:**
```
"❓ Having trouble? [See detailed guide]" (external link)
```

**On Success:**
```
"📚 Learn advanced features" (opens tips section)
```

**After Onboarding:**
```
Settings → Help & Learning:
├─ [Show Welcome Tutorial Again]
├─ [See Examples]
├─ [Open Docs]
├─ [Report Issue]
└─ [Send Feedback]
```

All links open in:
- External browser (for external links)
- VS Code markdown preview (for local docs)
- Never break workflow

---

## 🧪 Onboarding Testing Checklist

### Before Launch

- [ ] All flows tested on Windows, Mac, Linux
- [ ] All flows tested on dark and light themes
- [ ] Keyboard navigation works (Tab, Shift+Tab, Enter, Escape)
- [ ] Screen readers can navigate (NVDA, JAWS, VoiceOver)
- [ ] All links open correctly
- [ ] Code examples syntax highlight properly
- [ ] Mobile viewport (320px, 600px, 900px) all work
- [ ] API key test works for all providers
- [ ] Network failures handled gracefully
- [ ] Multiple launches don't repeat
- [ ] Skip paths work fully
- [ ] Return paths work fully
- [ ] Personalization works (language detection, framework detection)
- [ ] All copy is clear and jargon-free
- [ ] All instructions are accurate
- [ ] Edge cases all handled
- [ ] Timer/timeout scenarios tested
- [ ] Interruption scenarios tested (close, alt+tab, etc)

### User Testing

- [ ] 10 users, first-time experience
- [ ] Track time to completion
- [ ] Track completion rate
- [ ] Track skip rate
- [ ] Survey: "Was this helpful?"
- [ ] Survey: "Confident to proceed?"
- [ ] Observe points of confusion
- [ ] Collect feedback on messaging
- [ ] Test with both expert and novice users

---

## 🎬 Implementation Sequence

### Phase: Onboarding Implementation Timeline

**Week 1 (Concurrent with Core WebView):**
- [ ] Create OnboardingManager class
- [ ] Implement welcome modal component
- [ ] Create modal styling (light/dark)
- [ ] Implement persistence (tracked state)

**Week 2:**
- [ ] Create demo flow component
- [ ] Add code examples (personalized)
- [ ] Test welcome → demo flow
- [ ] Implement skip/close handlers

**Week 3:**
- [ ] Create API setup flow (simplified)
- [ ] Integrate with existing ApiKeyManager
- [ ] Add error state handling
- [ ] Test all edge cases

**Week 4:**
- [ ] Create return paths (Show Again button)
- [ ] Add progressive learning tips
- [ ] Implement banner notifications
- [ ] Test interrupt/resume scenarios

**Week 5:**
- [ ] Full accessibility audit
- [ ] Mobile responsiveness testing
- [ ] User testing with 10+ users
- [ ] Feedback incorporation

**Week 5 (Final):**
- [ ] Polish messaging
- [ ] Fine-tune timings
- [ ] Final launch checklist
- [ ] Release ready

---

## 🏆 Success Definition

### Onboarding is successful when:

✅ **60%+ of first-time users complete welcome**
- Every user sees it (100%)
- Most complete it (60%+)
- Some skip but can return (dismissible)

✅ **50%+ set up API during first session**
- API setup is easy to find
- Users understand why it's needed
- Demo mode reduces friction (alternative)

✅ **< 2 minutes to "ready to use" state**
- Welcome: < 30 sec
- Demo: < 30 sec
- API setup: < 60 sec
- Total: < 2 min

✅ **First use is successful with high confidence**
- Users understand what to do
- They see results immediately
- They feel good about taking next step

✅ **Users feel respected and supported**
- No forced steps
- Clear exit paths
- Helpful, not condescending tone
- Professional appearance

✅ **Users are excited to continue**
- Positive reinforcement throughout
- Small wins celebrated
- Clear path to advanced features
- Motivation to try next feature

---

## 📊 Success Measurement Plan

### Metrics to Track (First 30 Days)

```
A: Adoption
  - Extension installs
  - First launch rate
  - Onboarding completion rate
  - API setup rate
  - First improvement rate
  
B: Engagement
  - Return next day (% of users)
  - Return next week
  - Repeat uses per session
  - Features tried per user
  - Time in extension per session
  
C: Retention
  - 7-day retention
  - 30-day retention
  - Uninstall rate
  - Rating/review sentiment
  
D: Experience Quality
  - Satisfaction survey (1-5)
    "Was onboarding helpful?"
    "Did you feel ready to use?"
    "Would you recommend?"
  - Error rates during onboarding
  - Support requests related to inboarding
  - User feedback sentiment
```

### Targets (Conservative)

```
Install base: 1,000 users
Completion: 600 users (60%)
API setup: 500 users (50% of 1000)
First real use: 400 users (40% of 1000)
7-day retention: 200 users (50% of 400)
30-day retention: 100 users (25% of 400)
Satisfaction: > 4.0/5.0
Rating: > 4.5/5.0
```

---

## 🎓 Complete Onboarding Experience

### The User Journey (From Installation to First Real Improvement)

```
0:00 sec → User installs PromptFix

0:05 sec → Extension loads
           VS Code shows notification
           "✨ Welcome to PromptFix"

0:10 sec → Welcome modal appears (auto)
           Shows example (real before/after)
           3 buttons: [Try It] [Skip] [Never Show]

Option A: "Try It" → Demo Flow
  0:30 sec → Step 1: Demo setup
             Shows detected code, language, framework
             Shows example prompt
             [Show Improvement]
  
  1:00 min → Step 2: Improvement preview
             Shows original vs improved
             Lists what changed
             [See AI Response] [Start Over] [Done]
  
  1:30 min → Step 3: Ready to proceed
             Shows 4-step workflow
             Two options: [Setup API] or [Try Demo Mode]
             Privacy explanation
  
  Option A1: [Setup API]
    1:40 → Choose provider (OpenAI recommended)
    1:50 → Get API key (link + paste)
    2:05 → Test connection
    2:15 → ✅ Ready to use
  
  Option A2: [Try Demo Mode]
    1:40 → Demo mode ready
            Can see improvements
            No AI responses yet
            Can upgrade anytime
    
    Later user runs PromptFix on real code:
    ✨ First real improvement
    Shows context detected
    Shows improvement
    "Nice! Your first prompt is ready."
    Ask: [Edit and send] [Copy] [Try again]

Option B: "Skip" → Dismissed
  0:15 sec → Modal closes
             Banner appears with quick info
             [Dismiss] [Show Guide Again]
             User can proceed normally
             
             Later: When user tries PromptFix
             Same experience, without modal

Option C: "Never Show Again" → Never appears again
  User can view onboarding from settings later
  Settings → Help & Learning → [Show Again]
```

---

## 🎉 Final Onboarding Summary

The PromptFix onboarding is designed to:

✅ **Show, don't tell** - Real example in 30 seconds  
✅ **Be lightweight** - Complete in < 2 minutes  
✅ **Respect users** - Skip options, no forced steps  
✅ **Build confidence** - Success proven immediately  
✅ **Provide value** - Understand purpose clearly  
✅ **Enable action** - Next steps obvious  
✅ **Maintain humility** - Professional, not pushy  
✅ **Support learning** - Progressive tips ongoing  
✅ **Handle errors** - Graceful recovery paths  
✅ **Match quality standards** - Top-tier tool experience  

---

**PromptFix Onboarding Design - Complete**  
**Ready for Implementation**  
**Estimated Build Time: 2 weeks (concurrent with Phase 2)**
