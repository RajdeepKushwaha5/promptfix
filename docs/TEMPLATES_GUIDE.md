# PromptFix Templates Guide

## Overview

PromptFix includes **10 professional prompt templates** designed to guide users in writing situation-aware, domain-specific prompts that produce professional results from AI models.

## Core Philosophy

> **Prompts are the product.** The quality of your AI results depends entirely on the quality of your instructions to the AI.

PromptFix templates ensure that:
- Frontend prompts generate **polished, modern designs** (not emoji-filled generic websites)
- Backend prompts focus on **scalability and security** (not just "working")
- Testing prompts demand **comprehensive coverage** (not just "passing")
- Documentation is **professional and complete** (not rushed)

## Available Templates

### Frontend Development (3 templates)

#### 1. Frontend Component Design
**For:** React, Vue, Svelte, or vanilla JS components
**Focuses on:**
- Modern design principles (Material Design, Tailwind, custom CSS)
- Accessibility (WCAG 2.1 AA standards)
- Dark mode + light mode support
- Mobile responsiveness
- Professional appearance (no excessive emoji)

**Example use case:** "I need a dropdown component"
→ Template ensures you get a polished, accessible dropdown with proper styling

#### 2. Design System / UI Library
**For:** Creating brand-wide component libraries
**Focuses on:**
- Color palette with accessibility ratios
- Typography hierarchy
- Component documentation
- Consistent spacing and interaction patterns

**Example use case:** "Help me create a design system"
→ Template ensures you define colors, typography, and components systematically

#### 3. Page Layout & Structure
**For:** HTML/CSS page structures
**Focuses on:**
- Semantic HTML5 structure
- Responsive design (320px to 4K)
- Accessibility and SEO
- Modern CSS Grid/Flexbox
- Dark mode support

**Example use case:** "Make a landing page"
→ Template ensures proper semantic structure, not just visual design

### Backend Development (2 templates)

#### 4. REST API Endpoint
**For:** Designing scalable, secure API endpoints
**Focuses on:**
- HTTP method and path design
- Input validation and error handling
- Security (SQL injection, DDoS protection)
- Performance optimization
- Rate limiting and caching

**Example use case:** "I need a user authentication endpoint"
→ Template ensures you get security-first design with proper validation

#### 5. Database Schema Design
**For:** Normalizing data and designing database tables
**Focuses on:**
- Data normalization
- Indexes and constraints
- Relationships and integrity
- Performance considerations
- Scalability planning

**Example use case:** "Design the database for an e-commerce site"
→ Template ensures proper normalization and performance planning

### Testing (2 templates)

#### 6. Unit Tests
**For:** Testing individual functions and components
**Focuses on:**
- Happy path + edge cases
- Error handling scenarios
- Mocking external dependencies
- Performance (< 100ms per test)
- 80%+ code coverage

**Example use case:** "Write tests for this function"
→ Template ensures you test edge cases and error paths, not just happy paths

#### 7. Integration Tests
**For:** Testing component interactions and workflows
**Focuses on:**
- User workflows (end-to-end journeys)
- API interactions
- Database operations
- Performance (< 5 seconds per test)

**Example use case:** "Test the login flow"
→ Template ensures you test complete user journeys, not isolated components

### Documentation (2 templates)

#### 8. Project README
**For:** Professional project documentation
**Focuses on:**
- Clear value proposition
- Installation and quick start
- Configuration and usage
- Architecture documentation
- Professional formatting

**Example use case:** "Write documentation for my project"
→ Template ensures complete, professional documentation

#### 9. Code Refactoring
**For:** Improving code quality and maintainability
**Focuses on:**
- Removing duplication
- Improving naming
- Simplifying conditionals
- Applying SOLID principles
- Performance optimization

**Example use case:** "How can I improve this code?"
→ Template ensures systematic refactoring, not just surface changes

#### 10. Code Documentation
**For:** Writing JSDoc comments and code explanations
**Focuses on:**
- Function documentation (parameters, return values)
- Complex algorithm explanation
- WHY comments (not WHAT)
- Class and module documentation

**Example use case:** "Document this function"
→ Template ensures complete JSDoc coverage, not just basic comments

## How to Use Templates

### In the PromptFix UI

1. **Open PromptFix** panel in VS Code
2. **Select from "Template Suggestions"** dropdown
3. **Review** the template preview
4. **Click "Use This Template"** to insert into prompt box
5. **Customize** the bracketed sections like `[COMPONENT_TYPE]`
6. **Click "Improve Prompt"** to enhance your template-based prompt

### Example Workflow

**Scenario:** You want a React button component

```
1. Open PromptFix
2. Select "Frontend Component Design" from templates
3. Read the preview (emphasizes accessibility, dark mode, modern design)
4. Click "Use This Template"
5. Replace [COMPONENT_TYPE] with "button"
6. Click "Improve Prompt"
7. Get a professionally structured, context-aware prompt
8. Copy or insert the improved prompt into your chat with AI
```

## Template Structure

Each template includes 4 key sections:

### 1. **Context Definition**
Specifies what technology/framework you're using so the AI understands the context.

### 2. **Requirements**
Professional requirements that define what "done" means:
- Quality standards (not just "works")
- Accessibility or security requirements
- Performance targets

### 3. **Deliverables or Acceptance Criteria**
Clear checkmarks (✓) showing exactly what should be delivered:
```
✓ WCAG 2.1 AA accessibility standards
✓ Responsive on all screen sizes
✓ Works in dark/light mode
```

### 4. **Professional Quality Emphasis**
Explicit guidance against generic, unpolished output:
- "Professional and modern, NOT generic"
- "Focus on scalability and security, NOT just working code"
- "Comprehensive coverage, NOT just passing tests"

## Integration with PromptFix System Prompts

When you use a template and click "Improve Prompt":

1. **PromptFix analyzes** your template-based prompt
2. **Detects the domain** (frontend, backend, testing, etc.)
3. **Applies domain-aware guidance** in the system prompt
4. **Produces a professional, structured prompt** that guides AI correctly

**Result:** The AI receives not just your prompt, but also context about professional standards for that domain.

## Example: Frontend Component → Improved Prompt

### Your template-based prompt:
```
You are building a professional React component for a user profile card.

Requirements:
- Follow modern design principles
- Implement accessibility
- Support dark mode
- Mobile-responsive
- Professional appearance (no excessive emoji)
```

### PromptFix improves it to:
```
You are building a professional React component for a user profile card.

CONTEXT AWARENESS: This is a FRONTEND component design task.
- Ensure the output is polished and modern, reflecting professional UI design standards
- Not generic or basic AI-generated design with placeholder content

CLARITY & SPECIFICITY:
- Component should display user avatar, name, bio, and contact links
- Include interactive states (hover effects, focus states)
- Output should be production-ready React code with TypeScript types

PROFESSIONAL QUALITY FOR FRONTEND:
✓ Modern, polished design (Material Design patterns or equivalent)
✓ Accessibility: WCAG 2.1 AA standards (ARIA labels, keyboard navigation)
✓ Responsive: Works on mobile (320px), tablet (768px), desktop (1920px+)
✓ Dark mode support with CSS variables or theme provider
✓ No styling libraries required - pure CSS or Tailwind utilities
✓ Complete JSDoc documentation

STRUCTURE:
1. Component interface/props specification
2. HTML/JSX structure with semantic markup
3. Styled CSS or Tailwind classnames
4. Event handlers and interaction logic
5. Example usage showing all prop combinations
```

Now the AI understands you want **professional, polished design** with **accessibility** and **dark mode**, not a basic generated component.

## Best Practices

1. **Customize the brackets** - Replace `[COMPONENT_TYPE]` with your specific context
2. **Add constraints** - Include performance targets, browser support, etc.
3. **Be specific** - More detail = better results
4. **Follow the structure** - The templates work best when you keep their organization
5. **Trust the emphasis** - Professional quality requirements are there for a reason

## Common Mistakes to Avoid

❌ **Don't:** Just paste the template without customizing  
✅ **Do:** Replace bracketed placeholders with your actual requirements

❌ **Don't:** Remove the "Professional Quality" section  
✅ **Do:** Keep the domain-specific quality standards

❌ **Don't:** Add vague requirements like "make it nice"  
✅ **Do:** Use the template's specific requirements (WCAG AA, mobile-first, etc.)

❌ **Don't:** Use generic prompts  
✅ **Do:** Use domain-aware templates that guide professional results

## Future Enhancements

The templates framework is designed to support:

- **Prompt history** - See past templates you've used
- **Custom templates** - Save your own template variations
- **Context detection** - Automatically suggest templates based on selected code
- **Template variants** - Different versions for different frameworks (React vs Vue, PostgreSQL vs MongoDB, etc.)
- **Team templates** - Shared templates for consistent team standards

## Summary

PromptFix templates are the foundation for **situation-aware, professional prompt engineering**. By providing proven structures for different development scenarios, they ensure your AI results match professional standards, not generic defaults.

**Use templates → Get structured prompts → Receive professional results**

