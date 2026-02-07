# PromptFix - Settings Panel Design

**Version:** 1.0  
**Status:** Complete Specification  
**Purpose:** Long-term control center for PromptFix  
**Philosophy:** Simple for beginners, powerful for experts  

---

## 🎯 Settings Panel Philosophy

**Core Principle:** "Everything visible, nothing overwhelming"

- Users should find what they need instantly
- Safe defaults mean zero configuration needed
- Advanced options exist but don't clutter beginners
- Every setting has clear purpose and impact

---

## 📋 Information Architecture

### Main Settings Sections

```
PromptFix Settings (sidebar)
│
├─ 🎯 Quick Start
│  └─ One-click setup link
│  └─ Status indicator
│  └─ Next recommended action
│
├─ 🔑 API Providers
│  ├─ Add new provider
│  ├─ Manage existing keys
│  ├─ Choose default
│  └─ Test connections
│
├─ 📝 Prompt & Style
│  ├─ Prompt template
│  ├─ Style preferences
│  ├─ Context depth
│  └─ Save/load templates
│
├─ 🔍 Context & Files
│  ├─ Auto-detect context
│  ├─ File processing size
│  ├─ Framework detection
│  └─ Language settings
│
├─ 🛡️  Privacy & Security
│  ├─ Data usage explanation
│  ├─ Cache settings
│  ├─ Local storage options
│  └─ Privacy controls
│
├─ ⚡ Performance
│  ├─ Token limits
│  ├─ Caching options
│  ├─ Background processing
│  └─ Cache management
│
├─ ⌨️  Keyboard Shortcuts
│  ├─ View all shortcuts
│  ├─ Customize shortcuts
│  └─ Export/import mappings
│
├─ 📚 Help & Learning
│  ├─ Documentation links
│  ├─ Examples
│  ├─ Show onboarding again
│  └─ Support contact
│
└─ 🔧 Advanced
   ├─ Debug mode
   ├─ Reset to defaults
   ├─ Export settings
   ├─ Import settings
   └─ Clear cache
```

---

## 🎨 UI Layout

### Settings Panel Structure

**Overall Layout:**
```
┌────────────────────────────────────────┐
│ ⬅️ PromptFix Settings                  │
├────────────────────────────────────────┤
│ Navigation  │ Content Area             │
│             │                          │
│ 🎯 Quick   │                          │
│    Start   │ [Active Section Content] │
│             │                          │
│ 🔑 API     │ Shows:                   │
│    Keys    │ • Current setting        │
│             │ • Description            │
│ 📝 Prompt  │ • Input/controls         │
│             │ • Help text              │
│ 🔍 Context │ • Live preview           │
│             │ • Save/reset buttons    │
│ 🛡️ Privacy │                          │
│             │                          │
│ ⚡ Perform │                          │
│    ance    │                          │
│             │                          │
│ ⌨️  Keys   │                          │
│             │                          │
│ 📚 Help    │                          │
│             │                          │
│ 🔧 Advanc  │                          │
│             │                          │
└────────────────────────────────────────┘
```

**Desktop width:** 1000-1200px  
**Navigation width:** 200px  
**Content width:** 700-900px  
**Responsive:** Stacks on < 800px

---

## 📋 Section Details

### 1️⃣ Quick Start (Onboarding Helper)

**Purpose:** Get new users oriented quickly

**Content:**
```
╔════════════════════════════════════════╗
║        🎯 Quick Start                   ║
║                                        ║
║ Status:                                 ║
║ ✅ Extension installed                  ║
║ ✅ Code detected (Python, 3 files)     ║
║ ⚠️  API key not configured              ║
║ ⏳ Not tested yet                       ║
║                                        ║
║ Next Step:                              ║
║ "Add your first API key to use         ║
║  PromptFix. Takes 1 minute."           ║
║                                        ║
║ ┌────────────────────────────────────┐
║ │ [Add API Key Now]                  │
║ └────────────────────────────────────┘
║                                        ║
║ Recent Actions:                         ║
║ • Extension loaded 2 minutes ago       ║
║ • 0 prompts improved                   ║
║ • 0 sends to AI                        ║
║                                        ║
║ [Show Full Tutorial] [Dismiss]         ║
║                                        ║
╚════════════════════════════════════════╝
```

**Components:**
- Status indicators (checkmarks, warnings)
- Recommended next action
- Quick stats
- Links to common actions

---

### 2️⃣ API Providers (Key Management)

**Purpose:** Add, manage, test API credentials

**Content:**
```
╔════════════════════════════════════════╗
║        🔑 API Providers                 ║
║                                        ║
║ Primary Provider:                       ║
║                                        ║
║ ⚪ OpenAI (ChatGPT)                    ║
║    Status: ✅ Configured & Working     ║
║    Last tested: 5 minutes ago          ║
║    Key: sk-...4a7b (last 4 shown)      ║
║                                        ║
║    [Test Connection] [Update Key]       ║
║    [Remove] [Set as Default]            ║
║                                        ║
║ ────────────────────────────────────   ║
║                                        ║
║ Other Available Providers:              ║
║                                        ║
║ ⭕ Anthropic (Claude)                  ║
║    Status: ❌ Not configured            ║
║    [Add Key]                            ║
║                                        ║
║ ⭕ Google (Gemini)                     ║
║    Status: ❌ Not configured            ║
║    [Add Key]                            ║
║                                        ║
║ ⭕ Azure OpenAI                         ║
║    Status: ❌ Not configured            ║
║    [Add Key]                            ║
║                                        ║
║ [+ Add Custom Provider]                 ║
║ [View Provider Comparison]              ║
║                                        ║
╚════════════════════════════════════════╝
```

**Features:**
- Show each provider status (configured, working, failed)
- Last test time (builds trust)
- Key masking (security)
- Quick actions: Test, Update, Remove, Set Default
- Add new provider option
- Comparison link

---

#### Expanded: Add New Key Flow

**When user clicks [Add Key]:**

```
╔════════════════════════════════════════╗
║     Add API Key                         ║
║                                        ║
║ Select Provider:                        ║
║ ⭕ Anthropic (Claude)                  ║
║ ⭕ Google (Gemini)                     ║
║ ⭕ Azure OpenAI                         ║
║ ⭕ Cohere                               ║
║ ⭕ Custom/Local API                    ║
║                                        ║
║ How to get your key:                    ║
║                                        ║
║ 1. [Open Anthropic Console]            ║
║    (Opens in browser)                  ║
║                                        ║
║ 2. Sign in / Create account             ║
║                                        ║
║ 3. Go to API Keys section               ║
║                                        ║
║ 4. Create new key                       ║
║                                        ║
║ 5. Paste here:                          ║
║                                        ║
║ ┌────────────────────────────────────┐
║ │ [Paste API Key]                    │
║ │ sk-xxxxxxxxxxxxxxxxxxxxxxx         │
║ │                                    │
║ │ 🔒 Securely stored on your PC      │
║ │    Never sent to PromptFix servers │
║ └────────────────────────────────────┘
║                                        ║
║ ┌────────────────────────────────────┐
║ │ [Verify & Save] [Cancel]           │
║ └────────────────────────────────────┘
║                                        ║
╚════════════════════════════════════════╝
```

---

#### Update Key Dialog

**When user clicks [Update Key]:**

```
╔════════════════════════════════════════╗
║     Update OpenAI Key                   ║
║                                        ║
║ Current key: sk-...4a7b                 ║
║ Added: 3 weeks ago                      ║
║ Last used: 2 hours ago                  ║
║ Status: ✅ Working                      ║
║                                        ║
║ New key:                                ║
║ ┌────────────────────────────────────┐
║ │ [Paste new key]                    │
║ │ sk-xxxxxxxxxxxxxxxxxxxxxxx         │
║ └────────────────────────────────────┘
║                                        ║
║ ☐ Keep old key as backup               ║
║   (can switch between them)             ║
║                                        ║
║ ┌────────────────────────────────────┐
║ │ [Verify & Save] [Keep Old] [Cancel]│
║ └────────────────────────────────────┘
║                                        ║
╚════════════════════════════════════════╝
```

---

#### Test Connection Dialog

**When user clicks [Test Connection]:**

```
Testing OpenAI API Key...
⏳ Verifying (this takes < 5 seconds)

[After verification]

╔════════════════════════════════════════╗
║     ✅ Connection Successful            ║
║                                        ║
║ Your OpenAI API key is working!        ║
║                                        ║
║ Details:                                ║
║ • Organization: Personal               ║
║ • Account type: Free trial              ║
║ • Usage this month: 15,000 tokens       ║
║ • Limit: Unlimited                      ║
║                                        ║
║ [Close] [Get Help if Issues]           ║
║                                        ║
╚════════════════════════════════════════╝

OR if failed:

╔════════════════════════════════════════╗
║     ❌ Connection Failed                ║
║                                        ║
║ The API key didn't work. Reasons:      ║
║ • Key is invalid or expired             ║
║ • You're offline                        ║
║ • OpenAI is down (check status)        ║
║                                        ║
║ [Get New Key] [Troubleshooting]        ║
║ [Try Again] [Use Different Provider]   ║
║                                        ║
╚════════════════════════════════════════╝
```

---

### 3️⃣ Prompt & Style (Customization)

**Purpose:** Customize how prompts are generated

**Content:**
```
╔════════════════════════════════════════╗
║     📝 Prompt & Style                   ║
║                                        ║
║ Prompt Style:                           ║
║                                        ║
║ ⭕ Professional                         ║
║   Clear, concise, business-ready       ║
║                                        ║
║ ⭕ Detailed                             ║
║   Verbose, include all options          ║
║                                        ║
║ ⭕ Creative                             ║
║   Encourage alternative approaches     ║
║                                        ║
║ ⭕ Educational                          ║
║   Include explanations & examples      ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Tone:                                   ║
║ ⭕ Formal / ⭕ Casual / ⭕ Balanced   ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Include in Improved Prompts:            ║
║                                        ║
║ ☑️  File path                           ║
║ ☑️  Framework information               ║
║ ☑️  Language                            ║
║ ☑️  Context depth                       ║
║ ☐ Related imports                       ║
║ ☐ Function signatures                  ║
║ ☐ Recent changes (git diff)             ║
║ ☐ Project structure                    ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Custom Prefix:                          ║
║ ┌────────────────────────────────────┐
║ │ [Optional text to add to every    │
║ │  prompt. E.g.: "Use modern         │
║ │  Python 3.11+"]                   │
║ │                                    │
║ └────────────────────────────────────┘
║                                        ║
║ Custom Suffix:                          ║
║ ┌────────────────────────────────────┐
║ │ [Optional text after every prompt  │
║ │  E.g.: "Fix any security issues"]  │
║ │                                    │
║ └────────────────────────────────────┘
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Live Preview:                           ║
║ ┌────────────────────────────────────┐
║ │ Example improved prompt:            │
║ │                                    │
║ │ "Create a Python function that    │
║ │  validates email addresses using  │
║ │  regex. Use modern Python 3.11+   │
║ │  [File: utils.py]                 │
║ │  [Framework: None] Fix any         │
║ │  security issues"                  │
║ │                                    │
║ └────────────────────────────────────┘
║                                        ║
║ [Reset to Default] [Save Template]    ║
║                                        ║
╚════════════════════════════════════════╝
```

**Key Features:**
- Style presets (Professional, Detailed, Creative, Educational)
- Tone selector
- Checkbox options for what to include
- Custom prefix/suffix
- Live preview (shows impact)
- Save as template

---

#### Expand: Template Management

**Saved Templates Option:**

```
╔════════════════════════════════════════╗
║     📋 Saved Templates                  ║
║                                        ║
║ My Templates:                           ║
║                                        ║
║ ► Professional Django                  ║
║  Settings: Professional style, formal  ║
║  Includes: Framework, file path        ║
║  [Use] [Edit] [Delete]                 ║
║                                        ║
║ ► Detailed Python                      ║
║  Settings: Detailed style, casual      ║
║  Includes: All options + project info  ║
║  [Use] [Edit] [Delete]                 ║
║                                        ║
║ ► Quick Code Review                    ║
║  Settings: Professional, balanced      ║
║  Includes: File, language              ║
║  [Use] [Edit] [Delete]                 ║
║                                        ║
║ [+ Create New Template] [Import]       ║
║                                        ║
╚════════════════════════════════════════╝
```

---

### 4️⃣ Context & Files (Smart Detection)

**Purpose:** Control what context PromptFix gathers automatically

**Content:**
```
╔════════════════════════════════════════╗
║     🔍 Context & Files                  ║
║                                        ║
║ Auto-Detection:                         ║
║                                        ║
║ ☑️  Detect programming language        ║
║ ☑️  Detect framework                   ║
║ ☑️  Find related files                 ║
║ ☑️  Analyze imports                    ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ File Processing:                        ║
║                                        ║
║ Max file size: [50 KB ▼]               ║
║              (Balance: speed vs detail) ║
║                                        ║
║ Max total context: [500 KB ▼]          ║
║              (Don't overwhelm AI)      ║
║                                        ║
║ Related files to include: [3 ▼]        ║
║              (Find 1-5 most relevant) ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Language Support:                       ║
║                                        ║
║ ☑️  Python, JavaScript, TypeScript     ║
║ ☑️  Java, C#, C++, Go, Rust            ║
║ ☑️  PHP, Ruby, Swift                   ║
║ ☑️  Other languages (text-based)       ║
║                                        ║
║ [Manage Language Settings]             ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Framework Detection:                    ║
║                                        ║
║ Currently Supporting:                   ║
║ • React, Vue, Angular, Svelte          ║
║ • Django, Flask, FastAPI                ║
║ • Spring, Spring Boot                   ║
║ • Rails, Phoenix, Laravel               ║
║                                        ║
║ [+ Add Custom Framework Detection]     ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Excluded Patterns:                      ║
║ ┌────────────────────────────────────┐
║ │ Files to skip (one per line):       │
║ │ node_modules/                       │
║ │ __pycache__/                        │
║ │ .git/                               │
║ │ *.min.js                            │
║ │                                    │
║ │ [Add more...]                       │
║ └────────────────────────────────────┘
║                                        ║
║ [Reset to Default]                     ║
║                                        ║
╚════════════════════════════════════════╝
```

**Dynamic Updates:**

If user changes "Related files to include" from 3 to 5:
- UI shows example: "Will now analyze up to 5 related files instead of 3"
- User understands impact immediately

---

### 5️⃣ Privacy & Security (Trust Center)

**Purpose:** Explain data handling and give users control

**Content:**
```
╔════════════════════════════════════════╗
║     🛡️  Privacy & Security              ║
║                                        ║
║ Data Privacy                            ║
║ ─────────────────────────────────────  ║
║                                        ║
║ "Your code never leaves VS Code"       ║
║                                        ║
║ What sends to AI:                       ║
║ • Your code selection (required)       ║
║ • Your prompt (required)               ║
║ • Code context (optional)              ║
║ • File paths (optional)                ║
║                                        ║
║ What never sends:                       ║
║ • Your API key 🔒                      ║
║ • Other files in project 🔒            ║
║ • Your credentials 🔒                  ║
║ • Your passwords 🔒                    ║
║                                        ║
║ [Learn More About Privacy] [Your Data] ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Data Processing                         ║
║ ─────────────────────────────────────  ║
║                                        ║
║ ☑️  Send prompts to AI providers       ║
║    (Required for AI responses)         ║
║                                        ║
║ ☑️  Cache improvements locally         ║
║    (Faster repeated prompts)           ║
║                                        ║
║ ☑️  Telemetry (anonymous)              ║
║    • Extension used (yes/no)           ║
║    • Errors encountered (count)        ║
║    • Aggregated metrics (no personal) ║
║                                        ║
║    [View Telemetry Details]            ║
║                                        ║
║ ☐ Share improvements (anonymous)       ║
║   Opt-in: Help improve PromptFix       ║
║   Your improvements → Research         ║
║   Fully anonymous, no identifiers      ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Security Best Practices                 ║
║ ─────────────────────────────────────  ║
║                                        ║
║ ✅ API Keys encrypted                   ║
║ ✅ Keys stored in VS Code SecretStore  ║
║ ✅ Keys never logged                    ║
║ ✅ Keys never transmitted to PromptFix║
║ ✅ TLS/HTTPS for API calls             ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Region & Compliance                     ║
║                                        ║
║ Data sent to:                           ║
║ ⭕ OpenAI (US-based)                   ║
║ ⭕ Anthropic (US-based)                ║
║ ⭕ Google Cloud (multiple regions)     ║
║ ⭕ Other (check provider)              ║
║                                        ║
║ [Compare Privacy Policies]             ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Data Deletion                           ║
║                                        ║
║ [Delete All Cached Data]               ║
║ [Delete Telemetry]                     ║
║ [Export My Data]                       ║
║ [Privacy Policy] [Terms] [Contact]     ║
║                                        ║
╚════════════════════════════════════════╝
```

**Key Features:**
- Clear explanation of data flow
- Trust indicators (checkmarks, locks)
- User controls (checkboxes)
- Optional features (telemetry, improvements)
- Compliance information
- Data management tools

---

### 6️⃣ Performance (Optimization)

**Purpose:** Control how PromptFix uses system resources

**Content:**
```
╔════════════════════════════════════════╗
║     ⚡ Performance                      ║
║                                        ║
║ Caching                                 ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Enable improvements cache:              ║
║ ☑️  Cache improved prompts locally     ║
║    (Faster repeated prompts)           ║
║                                        ║
║ Cache size:                             ║
║ [Unlimited ▼] (or [1 GB ▼])            ║
║                                        ║
║ Current cache size: 45 MB               ║
║ Cached items: 124 prompts               ║
║                                        ║
║ [Clear Cache Now] [Auto-clear weekly]  ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Token Limits                            ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Daily token limit:                      ║
║ [No limit ▼] (or [100k ▼] [500k ▼])   ║
║                                        ║
║ Shows: "You've used 25.5K today"       ║
║ Progress: ████░░░░░░ (25%)             ║
║                                        ║
║ Reset at: Midnight (your timezone)    ║
║ Get alerts when: [80% ▼]               ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Background Processing                  ║
║ ─────────────────────────────────────  ║
║                                        ║
║ ☑️  Analyze context in background      ║
║ ☐ Pre-generate suggestions             ║
║ ☑️  Index project files                ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Response Speed                          ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Timeout (wait max):                     ║
║ [10 sec ▼] (typical: 2-5 sec)          ║
║                                        ║
║ If timeout: [Use cached ▼]              ║
║ Options: Show error / Use last result  ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ System Resources                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Max parallel operations: [2 ▼]         ║
║ (Balance: speed vs CPU usage)          ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ [Reset Performance Defaults]           ║
║                                        ║
╚════════════════════════════════════════╝
```

---

### 7️⃣ Keyboard Shortcuts (Customization)

**Purpose:** View and customize keyboard shortcuts

**Content:**
```
╔════════════════════════════════════════╗
║     ⌨️  Keyboard Shortcuts              ║
║                                        ║
║ Default Shortcuts                       ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Open PromptFix             Cmd+Shift+A ║
║ Improve Selected                       ║
║                                        ║
║ Send to AI                 Cmd+Enter   ║
║                                        ║
║ Copy Result                Cmd+C       ║
║ (when focused on result)                ║
║                                        ║
║ Show Settings              Cmd+,       ║
║                                        ║
║ Undo                       Cmd+Z       ║
║ (undo last improvement)                 ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Customize                               ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Click any shortcut to change:           ║
║                                        ║
║ Open PromptFix: [Cmd+Shift+A ⓧ]       ║
║ (Press new key combo)                   ║
║                                        ║
║ Conflicts detected:                     ║
║ ⚠️  Cmd+Shift+P is already used by     ║
║    VS Code (Command Palette)            ║
║    You can override this. [Learn more] ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ [Reset to Default] [Export] [Import]   ║
║                                        ║
║ Save custom shortcuts to file           ║
║ (Useful for backup / sharing)           ║
║                                        ║
╚════════════════════════════════════════╝
```

---

### 8️⃣ Help & Learning (Support)

**Purpose:** Access learning resources easily

**Content:**
```
╔════════════════════════════════════════╗
║     📚 Help & Learning                  ║
║                                        ║
║ Getting Started                         ║
║ ─────────────────────────────────────  ║
║                                        ║
║ [Show Welcome Tutorial Again]          ║
║ [Quick Start Guide (3 min)]             ║
║ [Video Demo (2 min)]                   ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Documentation & Guides                  ║
║ ─────────────────────────────────────  ║
║                                        ║
║ [Complete User Guide]                  ║
║ [Tips & Tricks]                        ║
║ [Common Use Cases]                     ║
║ [Best Practices]                       ║
║ [Troubleshooting]                      ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Examples                                ║
║ ─────────────────────────────────────  ║
║                                        ║
║ [Examples by Language]                 ║
║ [Examples by Framework]                ║
║ [Real Improvement Examples]             ║
║ [Common Workflows]                     ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Community & Support                     ║
║ ─────────────────────────────────────  ║
║                                        ║
║ [GitHub Issues & Feedback]             ║
║ [Discord Community]                    ║
║ [Email Support]                        ║
║ [Report Bug]                           ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Information                             ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Current Version: 1.2.0                  ║
║ [Check for Updates]                    ║
║                                        ║
║ [Privacy Policy]                       ║
║ [Terms of Service]                     ║
║ [Changelog]                            ║
║                                        ║
╚════════════════════════════════════════╝
```

---

### 9️⃣ Advanced (Power User Tools)

**Purpose:** Expert settings and maintenance

**Content:**
```
╔════════════════════════════════════════╗
║     🔧 Advanced                         ║
║                                        ║
║ Debug Mode                              ║
║ ─────────────────────────────────────  ║
║                                        ║
║ ☐ Enable debug logging                ║
║   Shows detailed logs in console        ║
║   ⚠️  May impact performance            ║
║                                        ║
║ ☐ Show prompt building steps            ║
║   Displays each stage of improvement    ║
║                                        ║
║ ☐ Verbose API responses                ║
║   Shows full API response details       ║
║                                        ║
║ [Download Session Logs]                ║
║ [Clear Logs]                           ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Development & Testing                  ║
║                                        ║
║ ☐ Allow LLM responses (localhost)      ║
║   Address: [http://localhost:8000 ▼]  ║
║   (For local model testing)             ║
║                                        ║
║ ☐ Test mode (mock responses)           ║
║   Test without real API calls           ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Settings Management                     ║
║ ─────────────────────────────────────  ║
║                                        ║
║ [Export All Settings]                  ║
║ Save to JSON file (backup)              ║
║                                        ║
║ [Import Settings]                      ║
║ Restore from backup/migration           ║
║                                        ║
║ [Reset to Default]                     ║
║ ⚠️  This cannot be undone!              ║
║ Are you sure? [Yes] [Cancel]           ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Cache Management                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Current cache size: 45 MB               ║
║ Items cached: 124                       ║
║                                        ║
║ [Clear All Cache]                      ║
║ [Clear Old Items (> 30 days)]          ║
║ [View Cache Information]                ║
║                                        ║
║ ─────────────────────────────────────  ║
║                                        ║
║ Extension Data                          ║
║ ─────────────────────────────────────  ║
║                                        ║
║ [View Extension Path]                  ║
║ [View Config Files]                    ║
║ [View Error Log]                       ║
║ [Reinstall Extension] (downloads) ║
║                                        ║
╚════════════════════════════════════════╝
```

---

## ⚙️ Interaction Patterns

### Pattern 1: Dropdown Selection

**Example:** Prompt Style

```
Click: "Professional" ▼
Opens: ┌─────────────────┐
       │ Professional   │
       │ Detailed       │
       │ Creative       │
       │ Educational    │
       └─────────────────┘

Select: "Creative"
Updates: Radio button filled
Shows: Live preview updated
```

---

### Pattern 2: Text Input with Validation

**Example:** Max file size

```
Input field: [50 ▼]

Valid range: 1-500 KB
User enters: 0 → Shows error: "Min: 1 KB"
User enters: 600 → Shows warning: "Max: 500 KB"
User enters: 100 → ✅ Valid, saved

All inputs validated in real-time
```

---

### Pattern 3: Toggle (Checkbox)

**Example:** Auto-detection

```
☑️  Detect programming language
☐  Detect framework
☑️  Find related files

Clicking toggles checkbox
Changes take effect immediately
No "Save" button needed
Settings auto-saved
```

---

### Pattern 4: Destructive Actions

**Example:** Reset to Default

**Click [Reset to Default]:**
```
Modal appears:
╔─────────────────────────────┐
│ Reset to Default Settings? │
│                             │
│ This will:                  │
│ • Reset all prompt settings │
│ • Keep API keys intact      │
│ • Keep keyboard shortcuts   │
│ • Take effect immediately  │
│                             │
│ ⚠️  This cannot be undone! │
│                             │
│ [Reset] [Cancel]           │
└─────────────────────────────┘
```

---

## 📋 Validation Rules

### Input Validation

```
Max file size:
- Min: 1 KB
- Max: 500 KB
- Type: Integer
- Default: 50 KB
- On error: Show red border + message

Token limit:
- Min: 0 (unlimited)
- Max: 1,000,000
- On over typing: Auto-correct to max
- Warning at 80%: Yellow indicator

Custom text (prefix/suffix):
- Max: 200 characters each
- Character count shows: "45/200"
- No validation errors (freeform)
```

---

## 🎨 Visual Design

### Color System

**Light Mode:**
- Section headers: #0E639C (blue)
- Enabled controls: #333333 (dark gray)
- Disabled controls: #CCCCCC (light gray)
- Status: Green (#107C10) / Red (#F85050)
- Links: #0078D4 (blue)

**Dark Mode:**
- Section headers: #4FC1FF (light blue)
- Enabled controls: #FFFFFF
- Disabled controls: #555555 (dark gray)
- Status: Green (#4EC9B0) / Red (#F48771)
- Links: #59B4FF (bright blue)

---

### Typography

```
Section Title:     18px bold, color: section-header
Setting Label:     14px regular, color: text-primary
Description:       12px regular, color: text-secondary
Input field:       13px monospace, family: VS Code font
Status text:       12px regular, italic, color: status
Error message:     12px regular, color: error (red)
```

---

### Spacing

```
Section padding:      20px
Setting margin:       16px vertical, 0 horizontal
Label → Input:        8px spacing
Button spacing:       8px horizontal gap
Column gap:           16px
```

---

## ♿ Accessibility

### Keyboard Navigation

```
Tab → Navigate settings (down)
Shift+Tab → Navigate up
Enter → Activate button
Space → Toggle checkbox
Arrow keys → Select option
Escape → Close any dialogs
```

### ARIA Labels

```
<label for="max-file-size">Max file size</label>
<input id="max-file-size" aria-label="Max file size in KB" />

<button aria-label="Add new API key">
  [+ Add Key]
</button>

<section aria-labelledby="section-title">
  <h2 id="section-title">API Providers</h2>
  ...
</section>
```

### Color Contrast

```
All text: 7:1 minimum ratio (WCAG AAA)
Buttons: 5.5:1 minimum
Focus indicators: Always visible, not color-only
Status colors: Combined with icons/text
```

---

## 📱 Mobile Adaptation (< 800px)

### Layout Changes

**Desktop:** 2-column (sidebar + content)  
**Tablet (768-1024px):** Narrower sidebar (120px)  
**Mobile (< 768px):** Stacked, collapsible sidebar

```
Mobile Layout:
┌─────────────────┐
│ ≡ Settings ▼   │
├─────────────────┤
│ [Active section]│
│ [content]       │
│ [content]       │
│ [controls]      │
│                 │
│ [buttons]       │
└─────────────────┘
```

---

### Touch Adjustments

```
Button size: Min 48x48px (large for touch)
Tap targets: 32px minimum spacing
Scrolling: Smooth, responsive
Dropdowns: Full-height selector on mobile
Text inputs: Large, easy-to-tap
```

---

## 🔄 Settings Persistence

### Storage

**Where:**
- API keys → VS Code SecretStorage (encrypted)
- Preferences → VS Code globalState (JSON)
- Cache → Local file system
- Shortcuts → keybindings.json (VS Code standard)

**When:**
- Settings auto-saved on change
- No manual "Save" button needed
- Changes apply immediately
- If offline: Saved locally, synced when online

**Sync:**
```
With VS Code Settings Sync:
- All preferences sync across devices
- API keys: NOT synced (stay local)
- Shortcuts: Synced
- Templates: Synced
```

---

## 🧪 Testing Checklist

### Before Launch

- [ ] All settings save correctly
- [ ] Changes apply immediately
- [ ] Validation works correctly
- [ ] Dropdowns open/close smoothly
- [ ] Checkboxes toggle properly
- [ ] Input fields accept valid range
- [ ] Input fields reject invalid input
- [ ] Live preview updates correctly
- [ ] Keyboard navigation works
- [ ] Screen readers work
- [ ] Color contrast WCAG AA
- [ ] Desktop layout correct
- [ ] Tablet layout correct
- [ ] Mobile layout correct
- [ ] All links open in correct context
- [ ] Dialogs appear and close correctly
- [ ] Destructive action confirmations work
- [ ] Help links work
- [ ] Reset works without breaking
- [ ] Export/import works
- [ ] Dark/Light theme both work
- [ ] Works on Windows, Mac, Linux
- [ ] Works in portable VS Code
- [ ] Works with VS Code Remote
- [ ] No console errors
- [ ] Performance acceptable
- [ ] Print stylesheet (if applicable)

---

## 🎯 Success Metrics

### Usability
```
Settings found without help:     > 80% of users
Time to change a setting:        < 30 seconds
Feature discovery rate:          > 60%
Settings not accidentally reset: 0 incidents
```

### Retention
```
Users who customize:             > 40%
Users who return to settings:    > 30%
Feature exploration rate:        > 50%
```

### Quality
```
Validation errors:               < 1%
Crashes in settings:             0
Bugs reported:                   < 2
Support requests (settings):     < 5%
```

---

## 🎬 Implementation Phases

### Phase 1: Core Settings (Week 1)
- [ ] Settings panel layout
- [ ] Navigation sidebar
- [ ] API Providers section
- [ ] Basic styling
- [ ] Keyboard navigation

### Phase 2: Core Features (Week 2-3)
- [ ] Prompt & Style section
- [ ] Context & Files section
- [ ] Privacy section
- [ ] Live previews
- [ ] Validation

### Phase 3: Advanced (Week 3-4)
- [ ] Performance section
- [ ] Keyboard shortcuts
- [ ] Help & Learning
- [ ] Advanced section
- [ ] Settings persistence

### Phase 4: Polish (Week 4-5)
- [ ] Mobile optimization
- [ ] Accessibility audit
- [ ] Performance testing
- [ ] User testing
- [ ] Bug fixes

---

## ✅ Launch Checklist

### Functionality
- [ ] All sections working
- [ ] All controls functional
- [ ] All validations working
- [ ] All storage working
- [ ] All links working

### Design
- [ ] Matches VS Code style
- [ ] Dark/light modes perfect
- [ ] All fonts correct
- [ ] All colors correct
- [ ] All spacing correct

### Accessibility
- [ ] Keyboard only navigation
- [ ] Screen reader compatible
- [ ] Color contrast WCAG AA
- [ ] Focus always visible
- [ ] Labels on all inputs

### Performance
- [ ] No lag on open
- [ ] Quick setting changes
- [ ] Smooth animations
- [ ] Fast preview updates

### Quality
- [ ] 0 console errors
- [ ] 0 crashes
- [ ] No typos
- [ ] Helpful messages
- [ ] Clear documentation

---

## 🎉 Success Definition

**Settings panel is successful when:**

✅ Beginners can find what they need without help  
✅ Experts have powerful tools available  
✅ Changes take effect immediately  
✅ Safe defaults mean zero configuration needed  
✅ Advanced options don't overwhelm  
✅ Settings sync across devices (except keys)  
✅ Users feel in control  
✅ No support requests about settings  
✅ > 40% of users customize something  
✅ 0% accidental misconfiguration  

---

**PromptFix Settings Panel Design - Complete**  
**Ready for Implementation**  
**Estimated Build Time: 3-4 weeks**
