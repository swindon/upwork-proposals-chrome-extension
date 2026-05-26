# Upwork Proposal Generator

[![Built with React](https://img.shields.io/badge/Built%20with-React%2019-61DAFB?logo=react)](https://react.dev/)
[![Styled with Tailwind](https://img.shields.io/badge/Styled%20with-Tailwind%20CSS%20v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Powered by AI](https://img.shields.io/badge/Powered%20by-AI-orange)](https://openai.com/)

A powerful Chrome Extension that helps freelancers on Upwork generate tailored, professional proposals in seconds. Using advanced AI models, it extracts job details directly from the page and crafts a personalized response based on your custom system prompt.

## Features

- **One-Click Extraction:** Automatically pulls job titles and descriptions from Upwork job posts.
- **Multi-Model Support:** Choose between top-tier AI providers:
  - **OpenAI:** GPT-4o, GPT-4o mini, GPT-4 Turbo.
  - **Google Gemini:** Gemini 1.5 Flash, Gemini 1.5 Flash Lite.
  - **Anthropic Claude:** Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus.
- **Markdown Support:** Uses `turndown` to convert job descriptions to clean Markdown for better AI comprehension.
- **Customizable Prompt:** Fine-tune the AI's behavior with a personal system prompt and dynamic placeholders.
- **Secure Storage:** Your API keys are stored locally using `chrome.storage.local`.
- **Modern UI:** Built with React 19, Tailwind CSS v4, and Lucide icons for a sleek, responsive experience.

## Technology Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vitejs.dev/) with [@crxjs/vite-plugin](https://crxjs.dev/vite-plugin/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Markdown Conversion:** [Turndown](https://github.com/mixmark/turndown)

## Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/upwork-proposals-chrome-extension.git
   cd upwork-proposals-chrome-extension
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Build the project:

   ```bash
   npm run build
   ```

4. Load the extension into Chrome:
   - Open Chrome and navigate to `chrome://extensions/`.
   - Enable **Developer mode** (toggle in the top right).
   - Click **Load unpacked**.
   - Select the `dist` folder created in step 3.

## Usage

1. **Configure API Keys:**
   - Click the extension icon and select "Options" (or right-click the icon and choose "Options").
   - Enter your API keys for OpenAI, Gemini, or Claude.
   - Set your preferred model and customize your system prompt.

2. **Generate a Proposal:**
   - Navigate to an Upwork job post.
   - Open the extension popup.
   - Click **Generate Proposal**.
   - The AI will craft a response based on the job details and your settings.
   - Copy the generated text and paste it into Upwork!

## Architecture

- **`src/popup/`**: The main interface for extracting job data and triggering proposal generation.
- **`src/options/`**: Settings page for API configuration and prompt customization.
- **`src/background/`**: Service worker that orchestrates AI API requests to bypass CORS.
- **`src/content/`**: Script injected into Upwork pages to extract title and description via DOM selectors.
- **`src/lib/`**: Shared utilities for AI wrappers (`ai.ts`), storage (`storage.ts`), and constants (`constants.ts`).

## Development

Run the development server with HMR:

```bash
npm run dev
```

Lint the codebase:

```bash
npm run lint
```

## Support

If you like this project, consider supporting its development:

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Donate-facc15?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/scottwindon)

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
