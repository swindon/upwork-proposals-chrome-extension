import type { Settings } from './constants';

export async function generateProposal(settings: Settings, jobTitle: string, jobDescription: string): Promise<string> {
  const prompt = `
Job Title: ${jobTitle}
Job Description:
${jobDescription}

Please generate a proposal based on the job details above.
`;

  switch (settings.provider) {
    case 'openai':
      return callOpenAI(settings, prompt);
    case 'gemini':
      return callGemini(settings, prompt);
    case 'claude':
      return callClaude(settings, prompt);
    default:
      throw new Error('Unsupported provider');
  }
}

async function callOpenAI(settings: Settings, prompt: string): Promise<string> {
  if (!settings.openaiApiKey) throw new Error('OpenAI API Key is missing');

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${settings.openaiApiKey}`,
    },
    body: JSON.stringify({
      model: settings.openaiModel,
      messages: [
        { role: 'system', content: settings.systemPrompt },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`OpenAI Error: ${error.error?.message || response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

async function callGemini(settings: Settings, prompt: string): Promise<string> {
  if (!settings.geminiApiKey) throw new Error('Gemini API Key is missing');

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${settings.geminiModel}:generateContent?key=${settings.geminiApiKey}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: `${settings.systemPrompt}\n\n---\n\n${prompt}` }],
        },
      ],
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Gemini Error: ${error.error?.message || response.statusText}`);
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

async function callClaude(settings: Settings, prompt: string): Promise<string> {
  if (!settings.claudeApiKey) throw new Error('Claude API Key is missing');

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': settings.claudeApiKey,
      'anthropic-version': '2023-06-01',
      'dangerouslyAllowBrowser': 'true' // Since we are in an extension background script
    },
    body: JSON.stringify({
      model: settings.claudeModel,
      system: settings.systemPrompt,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Claude Error: ${error.error?.message || response.statusText}`);
  }

  const data = await response.json();
  return data.content[0].text;
}
