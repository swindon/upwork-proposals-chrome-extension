# Upwork Proposal Generator

A Chrome Extension built with React, Vite, and Tailwind CSS that assists freelancers on Upwork by automatically generating tailored proposals based on job descriptions using AI (OpenAI, Google Gemini, or Anthropic Claude).

## Project Overview

- **Purpose:** Automate the creation of personalized Upwork proposals.
- **Architecture:**
    - **Manifest V3:** Extension configuration.
    - **Popup UI (`src/popup/`):** The primary user interface triggered by the extension icon. It extracts job details from the current tab and triggers proposal generation.
    - **Options Page (`src/options/`):** A dedicated settings page for configuring AI providers, API keys, models, and custom system prompts.
    - **Background Script (`src/background/`):** A service worker that acts as an orchestrator for AI API requests to bypass CORS restrictions.
    - **Content Script (`src/content/`):** Injected into Upwork pages to extract job titles and descriptions via DOM selectors.
    - **Core Logic (`src/lib/`):** Shared utilities for storage management (`storage.ts`), AI provider wrappers (`ai.ts`), and global constants (`constants.ts`).

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vitejs.dev/) with [@crxjs/vite-plugin](https://crxjs.dev/vite-plugin/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Language:** TypeScript

## Building and Running

### Development
```bash
npm run dev
```
*Note: For Chrome extensions, the development flow usually involves loading the `dist` folder into Chrome and using Vite's HMR.*

### Production Build
```bash
npm run build
```
The output will be in the `dist/` directory.

### Loading into Chrome
1. Navigate to `chrome://extensions/`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the `dist/` folder in this project directory.

## Development Conventions

- **State Management:** Uses React `useState` and `useEffect` for local UI state; `chrome.storage.local` for persistent settings.
- **API Interaction:** All AI API calls are handled in `src/lib/ai.ts` and triggered by the background script to ensure security and avoid CORS issues.
- **UI Components:** Styled using Tailwind CSS utility classes. Icons are provided by Lucide.
- **Communication:**
    - **Popup -> Content Script:** Request job details via `chrome.tabs.sendMessage`.
    - **Popup -> Background Script:** Request proposal generation via `chrome.runtime.sendMessage`.
- **Type Safety:** Strict TypeScript usage with specific interfaces for `Settings` and `JobDetails`.

## Key Files

- `manifest.json`: Extension manifest and permissions.
- `vite.config.ts`: Build configuration for the Chrome extension.
- `src/lib/constants.ts`: Available AI providers, models, and default system prompts.
- `src/lib/ai.ts`: Wrapper functions for OpenAI, Gemini, and Claude APIs.
- `src/lib/storage.ts`: Abstraction for `chrome.storage.local`.
- `src/content/index.ts`: DOM selectors for extracting Upwork job data.
