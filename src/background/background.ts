import { getSettings } from '../lib/storage';
import { generateProposal } from '../lib/ai';

chrome.runtime.onInstalled.addListener(() => {
  console.log('Upwork Proposal Generator: Extension installed');
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  
  if (message.type === 'GENERATE_PROPOSAL') {
    const { title, description } = message.payload;
    
    handleGeneration(title, description)
      .then(proposal => {
        sendResponse({ success: true, proposal: proposal.replace(/[–—]+/g, ', ').replace(/\*{2,}/g, '') });
      })
      .catch((error: Error) => {
        sendResponse({ success: false, error: error.message });
      });
    
    return true; // Keep message channel open for async response
  }
  return true;
});

async function handleGeneration(title: string, description: string) {
  const settings = await getSettings();
  return await generateProposal(settings, title, description);
}
