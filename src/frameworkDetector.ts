/**
 * Framework Detector
 * 
 * Detects the programming language and framework being used.
 * Enables context-aware prompt enhancement.
 * 
 * This makes prompts adaptive per language/framework.
 * Instead of "write tests", it becomes "write Jest unit tests for React component"
 */

export interface DetectedFramework {
	language: ProgrammingLanguage;
	framework?: Framework;
	testFramework?: TestFramework;
	buildTool?: BuildTool;
	confidence: number; // 0-100
	reasoning: string;
}

export type ProgrammingLanguage =
	| 'javascript'
	| 'typescript'
	| 'python'
	| 'java'
	| 'csharp'
	| 'go'
	| 'rust'
	| 'cpp'
	| 'c'
	| 'ruby'
	| 'php'
	| 'swift'
	| 'kotlin'
	| 'unknown';

export type Framework =
	| 'react'
	| 'vue'
	| 'svelte'
	| 'angular'
	| 'nextjs'
	| 'nuxt'
	| 'remix'
	| 'django'
	| 'fastapi'
	| 'flask'
	| 'express'
	| 'nestjs'
	| 'spring'
	| 'dotnetcore'
	| 'rails'
	| 'laravel'
	| 'gin'
	| 'actix'
	| 'unknown';

export type TestFramework =
	| 'jest'
	| 'vitest'
	| 'mocha'
	| 'chai'
	| 'cypress'
	| 'playwright'
	| 'pytest'
	| 'unittest'
	| 'junitest'
	| 'xunit'
	| 'rspec'
	| 'phpunit'
	| 'unknown';

export type BuildTool =
	| 'webpack'
	| 'vite'
	| 'parcel'
	| 'rollup'
	| 'esbuild'
	| 'maven'
	| 'gradle'
	| 'npm'
	| 'yarn'
	| 'pnpm'
	| 'cargo'
	| 'pip'
	| 'unknown';

/**
 * File extension to language mapping
 */
const FILE_EXTENSION_MAP: Record<string, ProgrammingLanguage> = {
	'.js': 'javascript',
	'.jsx': 'javascript',
	'.ts': 'typescript',
	'.tsx': 'typescript',
	'.py': 'python',
	'.java': 'java',
	'.cs': 'csharp',
	'.go': 'go',
	'.rs': 'rust',
	'.cpp': 'cpp',
	'.c': 'c',
	'.rb': 'ruby',
	'.php': 'php',
	'.swift': 'swift',
	'.kt': 'kotlin',
};

/**
 * Package.json dependencies to framework mapping
 */
const PACKAGE_DEPENDENCIES_MAP: Record<string, Framework> = {
	react: 'react',
	'react-dom': 'react',
	'next': 'nextjs',
	'next.js': 'nextjs',
	'vue': 'vue',
	'vuex': 'vue',
	'pinia': 'vue',
	'nuxt': 'nuxt',
	'@nuxtjs': 'nuxt',
	'svelte': 'svelte',
	'@angular/core': 'angular',
	'angular': 'angular',
	'@nestjs/core': 'nestjs',
	'express': 'express',
	'fastapi': 'fastapi',
	'django': 'django',
	'flask': 'flask',
	'spring-boot': 'spring',
	'rails': 'rails',
	'laravel': 'laravel',
};

/**
 * Package.json dependencies to test framework mapping
 */
const TEST_DEPENDENCY_MAP: Record<string, TestFramework> = {
	'jest': 'jest',
	'vitest': 'vitest',
	'mocha': 'mocha',
	'chai': 'chai',
	'cypress': 'cypress',
	'playwright': 'playwright',
	'pytest': 'pytest',
	'unittest': 'unittest',
	'junit': 'junitest',
	'rspec': 'rspec',
	'phpunit': 'phpunit',
};

/**
 * Package.json dependencies to build tool mapping
 */
const BUILD_TOOL_MAP: Record<string, BuildTool> = {
	'webpack': 'webpack',
	'vite': 'vite',
	'parcel': 'parcel',
	'rollup': 'rollup',
	'esbuild': 'esbuild',
	'maven': 'maven',
	'gradle': 'gradle',
	'npm': 'npm',
	'yarn': 'yarn',
	'pnpm': 'pnpm',
	'cargo': 'cargo',
	'pip': 'pip',
};

/**
 * Detects framework from file extension
 */
export function getLanguageFromFilepath(filepath: string): ProgrammingLanguage {
	const ext = filepath.substring(filepath.lastIndexOf('.')).toLowerCase();
	return FILE_EXTENSION_MAP[ext] || 'unknown';
}

/**
 * Parses package.json content to detect frameworks
 */
export function detectFrameworkFromPackageJson(packageJsonContent: string): {
	framework: Framework;
	testFramework: TestFramework;
	buildTool: BuildTool;
} {
	try {
		const packageJson = JSON.parse(packageJsonContent);
		const deps = {
			...packageJson.dependencies,
			...packageJson.devDependencies,
			...packageJson.peerDependencies,
		};

		const depKeys = Object.keys(deps || {});

		// Find framework
		let framework: Framework = 'unknown';
		for (const [dep, fwk] of Object.entries(PACKAGE_DEPENDENCIES_MAP)) {
			if (depKeys.some(k => k.includes(dep))) {
				framework = fwk;
				break;
			}
		}

		// Find test framework
		let testFramework: TestFramework = 'unknown';
		for (const [dep, tfw] of Object.entries(TEST_DEPENDENCY_MAP)) {
			if (depKeys.includes(dep)) {
				testFramework = tfw;
				break;
			}
		}

		// Find build tool
		let buildTool: BuildTool = 'unknown';
		for (const [dep, btool] of Object.entries(BUILD_TOOL_MAP)) {
			if (depKeys.includes(dep)) {
				buildTool = btool;
				break;
			}
		}

		return { framework, testFramework, buildTool };
	} catch (e) {
		return { framework: 'unknown', testFramework: 'unknown', buildTool: 'unknown' };
	}
}

/**
 * Comprehensive framework detection
 */
export function detectFramework(
	filepath: string,
	fileContent?: string,
	packageJsonContent?: string
): DetectedFramework {
	const language = getLanguageFromFilepath(filepath);

	let framework: Framework = 'unknown';
	let testFramework: TestFramework = 'unknown';
	let buildTool: BuildTool = 'unknown';
	let confidence = 0;
	const hints: string[] = [];

	// Detect from file content
	if (fileContent) {
		// React detection
		if (fileContent.includes('import React') || fileContent.includes('jsx')) {
			framework = 'react';
			confidence += 40;
			hints.push('Found React imports');
		}
		// Vue detection
		if (fileContent.includes('<template>') || fileContent.includes('export default {') || fileContent.includes('vue')) {
			framework = 'vue';
			confidence += 40;
			hints.push('Found Vue template syntax');
		}
		// Svelte detection
		if (fileContent.includes('<script>') && fileContent.includes('let ') && filepath.includes('.svelte')) {
			framework = 'svelte';
			confidence += 50;
			hints.push('Found Svelte component');
		}
		// Django detection
		if (fileContent.includes('from django') || fileContent.includes('import django')) {
			framework = 'django';
			confidence += 40;
			hints.push('Found Django imports');
		}
		// FastAPI detection
		if (fileContent.includes('from fastapi') || fileContent.includes('@app.')) {
			framework = 'fastapi';
			confidence += 40;
			hints.push('Found FastAPI imports');
		}
		// Express detection
		if (fileContent.includes('express()') || fileContent.includes('app.get')) {
			framework = 'express';
			confidence += 40;
			hints.push('Found Express route patterns');
		}
		// NestJS detection
		if (fileContent.includes('@Controller') || fileContent.includes('@Module')) {
			framework = 'nestjs';
			confidence += 40;
			hints.push('Found NestJS decorators');
		}
		// Test imports
		if (fileContent.includes('import { jest') || fileContent.includes('describe(')) {
			testFramework = 'jest';
			confidence += 30;
			hints.push('Found Jest test syntax');
		}
		if (fileContent.includes('import { test') || fileContent.includes('@vitest')) {
			testFramework = 'vitest';
			confidence += 30;
			hints.push('Found Vitest syntax');
		}
		if (fileContent.includes('mocha') || fileContent.includes('it(')) {
			testFramework = 'mocha';
			confidence += 20;
			hints.push('Found Mocha test syntax');
		}
		if (fileContent.includes('pytest') || fileContent.includes('def test_')) {
			testFramework = 'pytest';
			confidence += 30;
			hints.push('Found pytest test function');
		}
	}

	// Detect from package.json
	if (packageJsonContent) {
		const detected = detectFrameworkFromPackageJson(packageJsonContent);
		if (detected.framework !== 'unknown') {
			framework = detected.framework;
			confidence = Math.min(100, confidence + 30);
			hints.push(`Found ${framework} in package.json dependencies`);
		}
		if (detected.testFramework !== 'unknown') {
			testFramework = detected.testFramework;
			hints.push(`Found ${testFramework} in package.json`);
		}
		if (detected.buildTool !== 'unknown') {
			buildTool = detected.buildTool;
		}
	}

	const reasoning = hints.length > 0 ? hints.join(' ') : 'Based on file extension and content analysis';

	return {
		language,
		framework: framework !== 'unknown' ? framework : undefined,
		testFramework: testFramework !== 'unknown' ? testFramework : undefined,
		buildTool: buildTool !== 'unknown' ? buildTool : undefined,
		confidence: Math.min(100, confidence),
		reasoning,
	};
}

/**
 * Gets framework-specific prompt enhancement
 */
export function getFrameworkEnhancement(framework: Framework, testFramework?: TestFramework): string {
	const frameworkGuidance: Record<Framework, string> = {
		react: `
Framework: React

Guidelines:
- Use functional components with hooks (useState, useEffect, useContext)
- Follow React best practices
- Consider component reusability
- Include proper prop typing (PropTypes or TypeScript)
- Handle loading and error states
- Optimize re-renders with React.memo or useMemo/useCallback when appropriate`,

		vue: `
Framework: Vue 3

Guidelines:
- Use Composition API when appropriate
- Follow Vue 3 best practices
- Structure templates with proper scoping
- Use reactive() or ref() for state management
- Include proper TypeScript types
- Follow Vue style guide`,

		svelte: `
Framework: Svelte

Guidelines:
- Leverage Svelte reactivity
- Keep stores minimal and focused
- Use reactive declarations where appropriate
- Optimize for bundle size (Svelte strength)
- Include proper types
- Follow Svelte conventions`,

		angular: `
Framework: Angular

Guidelines:
- Use services for shared logic
- Implement proper dependency injection
- Use reactive programming with RxJS
- Structure with modules appropriately
- Include TypeScript strict mode
- Follow Angular style guide`,

		nextjs: `
Framework: Next.js

Guidelines:
- Use App Router (Next.js 13+) or Pages Router appropriately
- Implement Server Components where beneficial
- Use API routes for backend logic
- Optimize for performance (Next.js features)
- Consider ISR, SSG, and SSR tradeoffs
- Include proper types`,

		nuxt: `
Framework: Nuxt

Guidelines:
- Use Nuxt conventions (pages, components, composables)
- Leverage auto-import system
- Consider SSR/SSG implications
- Use middleware for route protection
- Structure modules properly
- Follow Nuxt best practices`,

		remix: `
Framework: Remix

Guidelines:
- Use loaders and actions appropriately
- Follow progressive enhancement principles
- Optimize for performance
- Proper error boundaries
- Include proper types
- Follow Remix conventions`,

		django: `
Framework: Django

Guidelines:
- Follow Django MTV (Model-Template-View) pattern
- Use ORM for database operations
- Implement proper queryset optimization
- Include proper form handling
- Follow Django security practices
- Use migrations for schema changes`,

		fastapi: `
Framework: FastAPI

Guidelines:
- Use type hints for automatic validation
- Implement proper dependency injection
- Structure with routers appropriately
- Include comprehensive docstrings for auto-docs
- Follow FastAPI async best practices
- Include proper error handling`,

		flask: `
Framework: Flask

Guidelines:
- Keep application structure modular
- Use blueprints for organizing routes
- Implement proper error handling
- Use request/response patterns correctly
- Follow Flask conventions
- Include proper types when using`,

		express: `
Framework: Express

Guidelines:
- Use middleware effectively
- Implement proper error handling
- Structure with routers appropriately
- Include request validation
- Follow Express best practices
- Consider async/await over callbacks`,

		nestjs: `
Framework: NestJS

Guidelines:
- Use modules to organize code
- Implement services for business logic
- Use proper dependency injection
- Include proper decorators usage
- Structure with controllers appropriately
- Follow TypeScript strict mode`,

		spring: `
Framework: Spring Boot

Guidelines:
- Use annotations properly
- Implement dependency injection
- Structure with @Service/@Controller/@Repository
- Include proper transaction management
- Use JPA/Hibernate for data access
- Follow Spring conventions`,

		dotnetcore: `
Framework: .NET Core

Guidelines:
- Follow C# naming conventions
- Use dependency injection
- Structure with proper separation of concerns
- Include proper null-handling (nullable reference types)
- Use async/await for I/O operations
- Follow SOLID principles`,

		rails: `
Framework: Rails

Guidelines:
- Follow Rails conventions over configuration
- Use ActiveRecord properly
- Leverage Rails generators
- Include proper validations
- Use migrations for schema changes
- Follow DRY principle`,

		laravel: `
Framework: Laravel

Guidelines:
- Use Eloquent ORM
- Follow Laravel conventions
- Implement proper middleware
- Use service providers appropriately
- Include blade templates correctly
- Follow Laravel security practices`,

		gin: `
Framework: Gin

Guidelines:
- Use middleware effectively
- Implement proper error handling
- Structure routes appropriately
- Include request binding
- Follow Go best practices
- Use concurrency patterns when appropriate`,

		actix: `
Framework: Actix-web

Guidelines:
- Use actors for async operations
- Implement proper middleware
- Handle errors appropriately
- Structure with services
- Leverage Rust type system
- Follow Actix conventions`,

		unknown: '',
	};

	const testGuidance: Record<TestFramework, string> = {
		jest: `
Test Framework: Jest

Include:
- Describe blocks for organization
- Test cases with clear names
- Setup/teardown with beforeEach/afterEach
- Mock external dependencies
- Snapshot tests for component snapshots
- Coverage targets (80%+ recommended)`,

		vitest: `
Test Framework: Vitest

Include:
- Modern syntax similar to Jest
- Fast test execution
- Native ES modules
- Built-in Watch mode
- Proper test isolation
- Coverage reporting`,

		mocha: `
Test Framework: Mocha

Include:
- Describe/it syntax
- Proper test organization
- Before/after hooks
- Assertion library (chai) integration
- Test reporters
- Async test handling`,

		chai: `
Test-Assertion: Chai

Include:
- BDD style assertions
- Clear assertion messages
- Proper chaining
- Deep equality checks
- Custom assertions when needed
- Readable test output`,

		cypress: `
Test Framework: Cypress

Include:
- Page object patterns
- Proper selectors
- Wait strategies (avoid hardcoded waits)
- Test isolation
- Clear error messages
- Visual regression testing`,

		playwright: `
Test Framework: Playwright

Include:
- Cross-browser testing
- Proper wait strategies
- Test fixtures for setup
- Page object models
- Screenshot testing
- Network mocking`,

		pytest: `
Test Framework: pytest

Include:
- Fixture-based setup
- Parametrized tests
- Proper assertions
- Package structure
- Plugin ecosystem usage
- Coverage with pytest-cov`,

		unittest: `
Test Framework: unittest

Include:
- TestCase-based structure
- setUp/tearDown methods
- Assertions library
- Test discovery
- Mock usage
- Test organization`,

		junitest: `
Test Framework: JUnit

Include:
- @Test annotations
- Proper assertions
- Setup/teardown with @Before/@After
- Parameterized tests
- Test suites organization
- Descriptive test names`,

		xunit: `
Test Framework: xUnit

Include:
- Theory/Fact attributes
- IDisposable for cleanup
- Proper assertions
- Test organization
- Parametrized tests
- Fixtures`,

		rspec: `
Test Framework: RSpec

Include:
- Describe/context/it syntax
- Proper matchers
- Let blocks for setup
- Before hooks
- Expect syntax
- Shared examples`,

		phpunit: `
Test Framework: PHPUnit

Include:
- Test case classes
- setUp/tearDown methods
- Proper assertions
- Data providers for parametrization
- Mock usage
- Coverage reporting`,

		unknown: '',
	};

	let guidance = frameworkGuidance[framework] || '';

	if (testFramework && testFramework !== 'unknown') {
		guidance += '\n' + testGuidance[testFramework];
	}

	return guidance;
}
