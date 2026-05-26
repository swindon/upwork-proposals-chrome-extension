import TurndownService from 'turndown';

const turndownService = new TurndownService();

console.log('Upwork Proposal Generator: Content script initialized');

function extractJobDetails() {
  // Selector for Title - Try several common Upwork patterns
  const titleSelectors = [
    '#main div.job-details-card h4',
    '[data-qa="job-title"]',
    'h1.break-word',
    '.up-card-header h1',
    'h1[role="heading"]',
    '.job-title h2',
    'h2.up-card-header-title',
    'main h1'
  ];

  let title = '';
  for (const selector of titleSelectors) {
    const el = document.querySelector(selector);
    if (el) {
      title = el.textContent?.trim() || '';
      if (title) break;
    }
  }

  // Fallback for title from document.title if it looks like a job page
  if (!title && document.title) {
    title = document.title.trim();
  }

  // Selector for Description
  const descriptionSelectors = [
    '#main div.job-details-card [data-test="Description"]',
    '#main div.job-details-card',
    '.fe-job-details .description',
    '.fe-job-details',
    '[data-qa="job-description"]',
    '[data-test="job-description"]',
    '.job-description',
    '.fe-job-description',
    'section.up-card-section .break-word',
    '.description',
  ];

  let description = '';
  for (const selector of descriptionSelectors) {
    const el = document.querySelector(selector);
    if (el) {
      // For Upwork, description often has "See more" or nested spans
      // Use innerHTML and convert to Markdown as requested
      const html = el.innerHTML || '';
      description = turndownService.turndown(html).trim() || '';
      if (description) break;
    }
  }
  // If we found a description but no title, maybe it's a side panel?
  // Try to find the title relative to the description if possible
  if (!title && description) {
    const descriptionEl = document.querySelector(descriptionSelectors.find(s => document.querySelector(s)) || '');
    if (descriptionEl) {
      // Look for a heading above the description
      const heading = descriptionEl.closest('article, section, .up-card')?.querySelector('h1, h2');
      if (heading) {
        title = heading.textContent?.trim() || '';
      }
    }
  }

  return { title, description };
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'EXTRACT_JOB_DETAILS') {
    const details = extractJobDetails();
    console.log('Upwork Proposal Generator: Extracted details', details);
    sendResponse(details);
  }
  return true;
});
