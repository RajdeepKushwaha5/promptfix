/**
 * Smart Context Collector
 * 
 * Intelligently gathers relevant files and context from the project.
 * Core of "Smart Context Intelligence" feature.
 * 
 * Levels:
 * Level 1 (Always): Current file, selected code
 * Level 2 (When Needed): Imports, adjacent files, tests, config
 * Level 3 (Optional): Full project scan, docs
 */

import * as vscode from 'vscode';
import { relative } from 'path';

export interface CollectedContext {
	currentFile: {
		path: string;
		content: string;
		language: string;
		size: number;
	};
	imports: Array<{
		path: string;
		content: string;
		size: number;
	}>;
	tests: Array<{
		path: string;
		content: string;
		size: number;
	}>;
	config: Array<{
		path: string;
		content: string;
		name: string;
	}>;
	relatedFiles: Array<{
		path: string;
		content: string;
		size: number;
		reason: string;
	}>;
	summary: string;
	totalSize: number;
	fileCount: number;
}

const MAX_FILE_SIZE = 50000; // 50KB max per file
const MAX_TOTAL_SIZE = 500000; // 500KB max total
const RELEVANT_CONFIG_FILES = ['package.json', 'tsconfig.json', 'eslint.config.js', '.env', '.eslintrc', 'jest.config.js'];

/**
 * Extracts import paths from code
 */
export function extractImports(code: string, language: string): string[] {
	const imports: Set<string> = new Set();

	if (language === 'typescript' || language === 'javascript') {
		// ES6 imports
		const esImports = code.match(/import\s+(?:.*\s+)?from\s+['"]([^'"]+)['"]/g) || [];
		esImports.forEach(imp => {
			const match = imp.match(/from\s+['"]([^'"]+)['"]/);
			if (match && !match[1].startsWith('node:') && !match[1].includes('node_modules')) {
				imports.add(match[1]);
			}
		});

		// CommonJS requires
		const requireImports = code.match(/require\s*\(\s*['"]([^'"]+)['"]\s*\)/g) || [];
		requireImports.forEach(imp => {
			const match = imp.match(/require\s*\(\s*['"]([^'"]+)['"]\s*\)/);
			if (match && !match[1].startsWith('node:') && !match[1].includes('node_modules')) {
				imports.add(match[1]);
			}
		});
	} else if (language === 'python') {
		// Python imports
		const pythonImports = code.match(/(?:^|\n)\s*(?:import|from)\s+([^\s,]+)/gm) || [];
		pythonImports.forEach(imp => {
			const match = imp.match(/(?:import|from)\s+([^\s,]+)/);
			if (match && !match[1].startsWith('_')) {
				imports.add(match[1]);
			}
		});
	}

	return Array.from(imports);
}

/**
 * Finds test file for a given source file
 */
export function findTestFile(sourcePath: string): string {
	const dir = sourcePath.substring(0, sourcePath.lastIndexOf('/'));
	const filename = sourcePath.substring(sourcePath.lastIndexOf('/') + 1);
	const base = filename.substring(0, filename.lastIndexOf('.'));
	const ext = filename.substring(filename.lastIndexOf('.'));

	// Common test file patterns
	const patterns = [
		`${dir}/${base}.test${ext}`,
		`${dir}/${base}.spec${ext}`,
		`${dir}/__tests__/${base}${ext}`,
		`${dir}/tests/${base}${ext}`,
		`${dir}/../__tests__/${base}${ext}`,
		`${dir}/../tests/${base}${ext}`,
	];

	return patterns[0]; // Return first pattern (caller should try each)
}

/**
 * Finds related files (siblings, same directory)
 */
export function findRelatedFiles(sourcePath: string, language: string): string[] {
	const dir = sourcePath.substring(0, sourcePath.lastIndexOf('/'));
	const related: string[] = [];

	// Common related file patterns
	const patterns: string[] = [];

	if (language === 'typescript' || language === 'javascript') {
		patterns.push(`${dir}/*.${language === 'typescript' ? 'ts' : 'js'}`);
		patterns.push(`${dir}/*.tsx`);
		patterns.push(`${dir}/*.json`);
	} else if (language === 'python') {
		patterns.push(`${dir}/*.py`);
	}

	return patterns;
}

/**
 * Reads file safely with size limits
 */
async function safeReadFile(uri: vscode.Uri): Promise<string | null> {
	try {
		const data = await vscode.workspace.fs.readFile(uri);
		const content = new TextDecoder().decode(data);

		// Truncate if too large
		if (content.length > MAX_FILE_SIZE) {
			return content.substring(0, MAX_FILE_SIZE) + '\n...[file truncated]';
		}

		return content;
	} catch (e) {
		return null;
	}
}

/**
 * Collects intelligent context from the project
 */
export async function collectContext(
	currentFile: vscode.TextDocument,
	selectedText?: string,
	includeRelated: boolean = true
): Promise<CollectedContext> {
	const context: CollectedContext = {
		currentFile: {
			path: currentFile.uri.fsPath,
			content: selectedText || currentFile.getText(),
			language: currentFile.languageId,
			size: (selectedText || currentFile.getText()).length,
		},
		imports: [],
		tests: [],
		config: [],
		relatedFiles: [],
		summary: '',
		totalSize: 0,
		fileCount: 1, // Current file
	};

	let totalSize = context.currentFile.size;

	// Get workspace root
	const workspaceFolder = vscode.workspace.getWorkspaceFolder(currentFile.uri);
	if (!workspaceFolder) {
		return context; // No workspace, return just current file
	}

	// Level 2: Find imports (if enabled and room)
	if (includeRelated && totalSize < MAX_TOTAL_SIZE) {
		const importPaths = extractImports(currentFile.getText(), currentFile.languageId);

		for (const importPath of importPaths.slice(0, 3)) {
			// Limit to 3 imports
			if (totalSize >= MAX_TOTAL_SIZE) {break;}

			// Try to resolve import path
			let resolvedPath = importPath;
			if (!resolvedPath.startsWith('.')) {
				continue; // Skip node_modules imports
			}

			// Try different extensions
			const extensions = ['', '.ts', '.tsx', '.js', '.jsx', '.py', '.go', '.rs'];
			for (const ext of extensions) {
				const possiblePath = `${workspaceFolder.uri.fsPath}/${resolvedPath}${ext}`;
				const uri = vscode.Uri.file(possiblePath);

				const content = await safeReadFile(uri);
				if (content) {
					context.imports.push({
						path: importPath,
						content: content,
						size: content.length,
					});
					totalSize += content.length;
					context.fileCount++;
					break;
				}
			}
		}
	}

	// Level 2: Find tests
	if (totalSize < MAX_TOTAL_SIZE) {
		const testPath = findTestFile(currentFile.uri.fsPath);
		const testUri = vscode.Uri.file(testPath);

		const testContent = await safeReadFile(testUri);
		if (testContent) {
			context.tests.push({
				path: testPath,
				content: testContent,
				size: testContent.length,
			});
			totalSize += testContent.length;
			context.fileCount++;
		}
	}

	// Level 2: Find config files
	if (totalSize < MAX_TOTAL_SIZE) {
		for (const configFile of RELEVANT_CONFIG_FILES) {
			if (totalSize >= MAX_TOTAL_SIZE) {break;}

			const possiblePaths = [
				`${workspaceFolder.uri.fsPath}/${configFile}`,
				`${workspaceFolder.uri.fsPath}/./` + configFile, // Current dir
			];

			for (const path of possiblePaths) {
				const uri = vscode.Uri.file(path);
				const content = await safeReadFile(uri);

				if (content) {
					context.config.push({
						path: configFile,
						content: content,
						name: configFile,
					});
					totalSize += content.length;
					context.fileCount++;
					break;
				}
			}
		}
	}

	// Build summary
	const summary = buildContextSummary(context);
	context.summary = summary;
	context.totalSize = totalSize;

	return context;
}

/**
 * Builds human-readable summary of collected context
 */
function buildContextSummary(context: CollectedContext): string {
	const parts: string[] = [];

	parts.push(`Current file: ${context.currentFile.path} (${context.currentFile.language})`);

	if (context.imports.length > 0) {
		parts.push(`Related modules: ${context.imports.map(i => i.path).join(', ')}`);
	}

	if (context.tests.length > 0) {
		parts.push('Tests found and included');
	}

	if (context.config.length > 0) {
		parts.push(`Config files: ${context.config.map(c => c.name).join(', ')}`);
	}

	return parts.join('\n');
}

/**
 * Formats collected context into prompt-friendly text
 */
export function formatContextForPrompt(context: CollectedContext): string {
	let formatted = '';

	formatted += `\n### Current File\n\`\`\`${context.currentFile.language}\n`;
	formatted += context.currentFile.content;
	formatted += '\n```\n';

	if (context.imports.length > 0) {
		formatted += '\n### Related Modules\n';
		context.imports.forEach(imp => {
			formatted += `\n**${imp.path}**\n\`\`\`\n`;
			formatted += imp.content.substring(0, 1000); // First 1000 chars
			if (imp.content.length > 1000) {
				formatted += '\n...[truncated]';
			}
			formatted += '\n```\n';
		});
	}

	if (context.tests.length > 0) {
		formatted += '\n### Tests\n';
		context.tests.forEach(test => {
			formatted += `\n**${test.path}**\n\`\`\`\n`;
			formatted += test.content.substring(0, 500);
			if (test.content.length > 500) {
				formatted += '\n...[truncated]';
			}
			formatted += '\n```\n';
		});
	}

	if (context.config.length > 0) {
		formatted += '\n### Configuration\n';
		context.config.forEach(cfg => {
			formatted += `\n**${cfg.name}**\n\`\`\`json\n`;
			formatted += cfg.content.substring(0, 500);
			if (cfg.content.length > 500) {
				formatted += '\n...[truncated]';
			}
			formatted += '\n```\n';
		});
	}

	return formatted;
}

/**
 * Smart context suggestions based on detected intent
 */
export function getContextRelevanceScore(context: CollectedContext, intent: string): number {
	let score = 0;

	// More relevant for certain intents
	if (intent === 'testing' && context.tests.length > 0) {
		score += 30;
	}
	if (intent === 'optimization' && context.imports.length > 0) {
		score += 20;
	}
	if (intent === 'refactoring' && context.config.length > 0) {
		score += 15;
	}

	score += Math.min(20, context.imports.length * 5);
	score += Math.min(10, context.fileCount);

	return Math.min(100, score);
}
