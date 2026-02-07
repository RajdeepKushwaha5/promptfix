/**
 * Intent Detector
 * 
 * Analyzes user prompts and code context to understand the true intent.
 * Answers: "Why is the user asking this?"
 * 
 * Intent types:
 * - debugging: Fix errors, trace issues
 * - testing: Write or improve tests
 * - optimization: Make faster/smaller/better performance
 * - refactoring: Clean up, improve structure
 * - documentation: Explain, add comments
 * - formatting: Style, structure, readability
 * - implementation: Add new features
 * - explanation: Understand existing code
 */

export type Intent = 
	| 'debugging'
	| 'testing'
	| 'optimization'
	| 'refactoring'
	| 'documentation'
	| 'formatting'
	| 'implementation'
	| 'explanation';

export interface DetectedIntent {
	intent: Intent;
	confidence: number; // 0-100
	keywords: string[];
	reasoning: string;
}

/**
 * Keyword patterns for each intent type
 */
const INTENT_PATTERNS: Record<Intent, RegExp[]> = {
	debugging: [
		/debug/i,
		/fix/i,
		/error/i,
		/bug/i,
		/issue/i,
		/trace/i,
		/problem/i,
		/wrong/i,
		/not work/i,
		/crash/i,
		/fail/i,
		/not working/i,
	],
	testing: [
		/test/i,
		/unit test/i,
		/integration test/i,
		/e2e/i,
		/coverage/i,
		/mock/i,
		/jest/i,
		/pytest/i,
		/tap/i,
		/vitest/i,
		/mocha/i,
	],
	optimization: [
		/optim/i,
		/faster/i,
		/performance/i,
		/slow/i,
		/speed/i,
		/efficient/i,
		/memory/i,
		/reduce size/i,
		/compress/i,
		/overhead/i,
		/profil/i,
	],
	refactoring: [
		/refactor/i,
		/clean/i,
		/simplif/i,
		/improve/i,
		/restructure/i,
		/better/i,
		/solid/i,
		/design pattern/i,
		/maintainab/i,
		/dry/i,
		/duplication/i,
	],
	documentation: [
		/document/i,
		/comment/i,
		/jsdoc/i,
		/docstring/i,
		/explain/i,
		/describe/i,
		/readme/i,
		/guide/i,
		/tutorial/i,
	],
	formatting: [
		/format/i,
		/style/i,
		/indent/i,
		/prettier/i,
		/lint/i,
		/eslint/i,
		/spacing/i,
		/structure/i,
		/organize/i,
	],
	implementation: [
		/implement/i,
		/build/i,
		/create/i,
		/add/i,
		/feature/i,
		/function/i,
		/method/i,
		/class/i,
		/module/i,
		/write/i,
	],
	explanation: [
		/explain/i,
		/understand/i,
		/how does/i,
		/what is/i,
		/describe/i,
		/meaning/i,
		/intent/i,
		/purpose/i,
		/why/i,
	],
};

/**
 * Detects intent from user prompt and code context
 */
export function detectIntent(userPrompt: string, codeContext?: string): DetectedIntent {
	const combined = (userPrompt + ' ' + (codeContext || '')).toLowerCase();

	const scores: Record<Intent, number> = {
		debugging: 0,
		testing: 0,
		optimization: 0,
		refactoring: 0,
		documentation: 0,
		formatting: 0,
		implementation: 0,
		explanation: 0,
	};

	const foundKeywords: string[] = [];

	// Score each intent based on keyword matches
	for (const [intent, patterns] of Object.entries(INTENT_PATTERNS) as [Intent, RegExp[]][]) {
		for (const pattern of patterns) {
			if (pattern.test(combined)) {
				scores[intent] += 20;
				const match = combined.match(pattern);
				if (match && !foundKeywords.includes(match[0])) {
					foundKeywords.push(match[0]);
				}
			}
		}
	}

	// Detect error stack traces (strong indicator of debugging)
	if (
		/Error:|at |stack trace|line \d+|Exception|undefined|null|TypeError|SyntaxError|ReferenceError/i.test(combined)
	) {
		scores.debugging += 50;
	}

	// Detect test-related patterns
	if (/\.test\.|\.spec\.|__tests__|test folder|test suite/i.test(combined)) {
		scores.testing += 30;
	}

	// Detect performance issues
	if (/loop|\[\]|recursion|O\(|complexity|iterator|memory leak/i.test(combined)) {
		scores.optimization += 25;
	}

	// Detect code smell indicators
	if (/duplicate|repeated|similar|copy-paste|too long|too complex|hard to read/i.test(combined)) {
		scores.refactoring += 25;
	}

	// Find highest scoring intent
	const sortedIntents = Object.entries(scores).sort(([, a], [, b]) => b - a);
	const [topIntent, topScore] = sortedIntents[0] as [Intent, number];

	const confidence = Math.min(100, Math.round((topScore / 100) * 100));

	const reasoning = generateReasoning(topIntent, foundKeywords, combined);

	return {
		intent: topIntent,
		confidence,
		keywords: foundKeywords.slice(0, 5),
		reasoning,
	};
}

/**
 * Generates human-readable explanation for detected intent
 */
function generateReasoning(intent: Intent, keywords: string[], context: string): string {
	const intentNames: Record<Intent, string> = {
		debugging: 'Debugging/Error Fixing',
		testing: 'Test Writing',
		optimization: 'Performance Optimization',
		refactoring: 'Code Refactoring',
		documentation: 'Documentation/Comments',
		formatting: 'Code Formatting',
		implementation: 'Feature Implementation',
		explanation: 'Code Explanation',
	};

	const intentHints: Record<Intent, string> = {
		debugging: 'Detected error-related keywords and potentially a stack trace.',
		testing: 'Detected test keywords (unit, integration, coverage, mocking).',
		optimization: 'Detected performance-related keywords (faster, memory, complexity).',
		refactoring: 'Detected code quality keywords (clean, simplify, maintainable).',
		documentation: 'Detected documentation keywords (comment, explain, JSDoc).',
		formatting: 'Detected formatting keywords (style, indent, lint, organize).',
		implementation: 'Detected implementation keywords (write, create, build, add feature).',
		explanation: 'Detected explanation keywords (explain, understand, how, what).',
	};

	return `${intentNames[intent]}: ${intentHints[intent]} Keywords: ${keywords.slice(0, 3).join(', ')}.`;
}

/**
 * Gets prompt enhancement suggestions based on detected intent
 */
export function getIntentEnhancements(intent: Intent): string {
	const enhancements: Record<Intent, string> = {
		debugging: `
You are a debugging expert.

Focus on:
- Root cause analysis
- Stack trace interpretation
- Minimal reproduction steps
- Why the error occurred
- Testing the fix

Include:
- Root cause
- Solution with code
- How to prevent similar issues
- Testing steps`,

		testing: `
You are a QA and testing expert.

Focus on:
- Test coverage
- Edge cases and boundaries
- Error scenarios
- Performance tests
- Mock strategies

Include:
- Happy path tests
- Edge case tests
- Error handling tests
- Unit test examples
- Integration test examples`,

		optimization: `
You are a performance engineer.

Focus on:
- Time complexity analysis
- Memory efficiency
- Algorithmic improvements
- Caching opportunities
- Profiling recommendations

Include:
- Current complexity analysis (Big O)
- Optimized approach
- Complexity improvements
- Code comparison
- Benchmark suggestions`,

		refactoring: `
You are a senior engineer focused on code quality.

Apply:
- SOLID principles
- DRY (Don't Repeat Yourself)
- Clean code practices
- Design patterns
- Readability improvements

Include:
- Why each change improves code
- Before/after comparison
- Testing to ensure no behavior change
- Performance impact analysis`,

		documentation: `
You are a technical writer and code explainer.

Create:
- Clear explanations (assume junior developer level)
- JSDoc/docstring format
- Usage examples
- Assumptions and constraints
- Related functions/context

Include:
- What it does (not how)
- Parameters and return values
- Example usage
- Exception scenarios`,

		formatting: `
You are a code style expert.

Apply:
- Consistent indentation
- Clear variable naming
- Logical code organization
- Line length management
- Comment placement

Include:
- Formatted code
- Style guide justification
- Automated formatter config`,

		implementation: `
You are a full-stack engineer.

Deliver:
- Complete, working implementation
- Edge case handling
- Error handling
- Performance considerations
- Type safety

Include:
- Full code
- Usage example
- Test cases
- Documentation`,

		explanation: `
You are a code mentor and explainer.

Explain:
- What the code does
- Why it's written this way
- Key concepts involved
- Assumptions and constraints
- Potential improvements

Use:
- Simple language (junior-level)
- Analogies and examples
- Step-by-step breakdowns
- Visual descriptions where helpful`,
	};

	return enhancements[intent];
}

/**
 * Confidence level interpretation
 */
export function getConfidenceLabel(confidence: number): string {
	if (confidence >= 80) {return 'Very High';}
	if (confidence >= 60) {return 'High';}
	if (confidence >= 40) {return 'Medium';}
	return 'Low';
}
