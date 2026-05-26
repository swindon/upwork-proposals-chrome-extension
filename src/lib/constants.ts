export const PROVIDERS = [
  { id: 'openai', name: 'OpenAI' },
  { id: 'gemini', name: 'Google Gemini' },
  { id: 'claude', name: 'Anthropic Claude' },
] as const;

export const MODELS = {
  openai: [
    { id: 'gpt-4o', name: 'GPT-4o' },
    { id: 'gpt-4o-mini', name: 'GPT-4o mini' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo' },
  ],
  gemini: [
    { id: 'gemini-flash-latest', name: 'Gemini Flash' },
    { id: 'gemini-flash-lite-latest', name: 'Gemini Flash Lite' },
  ],
  claude: [
    { id: 'claude-3-5-sonnet-latest', name: 'Claude 3.5 Sonnet' },
    { id: 'claude-3-5-haiku-latest', name: 'Claude 3.5 Haiku' },
    { id: 'claude-3-opus-latest', name: 'Claude 3 Opus' },
  ],
} as const;

export type ProviderId = typeof PROVIDERS[number]['id'];

export interface Settings {
  provider: ProviderId;
  openaiModel: string;
  geminiModel: string;
  claudeModel: string;
  openaiApiKey: string;
  geminiApiKey: string;
  claudeApiKey: string;
  systemPrompt: string;
}

export const DEFAULT_SETTINGS: Settings = {
  provider: 'openai',
  openaiModel: 'gpt-4o',
  geminiModel: 'gemini-flash-latest',
  claudeModel: 'claude-3-5-sonnet-latest',
  openaiApiKey: '',
  geminiApiKey: '',
  claudeApiKey: '',
  systemPrompt: `You are an expert Upwork proposal writer. Your goal is to write a highly engaging, professional, and tailored proposal based on the job description provided. 

Guidelines:
1. Start with a strong hook that references a specific detail from the job post.
2. Briefly explain why you are the perfect fit for this specific problem.
3. Mention relevant experience or tools without being generic.
4. Keep it concise (2-3 short paragraphs).
5. End with a clear call to action or an insightful question about the project.
6. Use a natural, human-like tone. Avoid AI-sounding clichés.

My name is: [Name]
My skills: [Skills]`,
};
