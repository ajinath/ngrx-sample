# Angular 21 App AI Instructions

## Architecture Overview
This is a standalone Angular 21 application using the new application builder. Key characteristics:
- **Standalone components**: No NgModules; components declare dependencies via `imports` array
- **Signals for state**: Use Angular signals for reactive state management (e.g., `protected readonly title = signal('angular-21-app')` in `app.ts`)
- **Router setup**: Configured with `provideRouter(routes)` in `app.config.ts`, but routes array is currently empty

## Component Patterns
- **Structure**: Components use separate `.ts`, `.html`, and `.scss` files
- **Imports**: Declare dependencies in `imports` array (e.g., `imports: [RouterOutlet]`)
- **Styling**: Default to SCSS; schematics generate components with `style: 'scss'`
- **Selector prefix**: Use `app-` prefix for components

## Testing Framework
- **Runner**: Vitest replaces Karma/Jasmine; run tests with `ng test`
- **Config**: `tsconfig.spec.json` includes `vitest/globals` types
- **Environment**: Uses jsdom for DOM simulation

## Build System
- **Builder**: `@angular/build:application` for modern bundling
- **Commands**: `ng serve` (dev server), `ng build` (production build with hashing and budgets)
- **Assets**: Static files served from `public/` directory

## Code Quality & Style
- **TypeScript**: Strict mode enabled with `strictTemplates: true` and additional compiler options like `noImplicitOverride`
- **Prettier**: Configured with `printWidth: 100`, `singleQuote: true`, and Angular parser for HTML files
- **Linting**: No custom ESLint rules; rely on Angular CLI defaults

## Developer Workflows
- **Generation**: `ng generate component <name>` creates standalone components with SCSS
- **Watch mode**: `npm run watch` for continuous builds during development
- **Error handling**: Global error listeners provided in app config

## Key Files
- `app.config.ts`: Application providers and router setup
- `app.routes.ts`: Route definitions (currently empty)
- `angular.json`: Project config with SCSS default for components</content>
<parameter name="filePath">/Users/ajinathjedhe/projects/angular/angular-21-app/.github/copilot-instructions.md