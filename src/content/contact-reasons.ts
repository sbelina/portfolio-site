/**
 * Reasons for contact: one list read by the Contact form (src/design/FoundationPage.tsx) and the server
 * (worker/contact-rules.ts), so a reason the form offers is always one the server accepts. Each has the
 * prompt the form asks. Employment first; résumé and deep-dive requests arrive here with their context.
 */
export const contactReasons = [
  { value: 'employment', label: 'Employment or leadership opportunity', prompt: 'Tell me about the role or initiative.' },
  { value: 'resume', label: 'Résumé request', prompt: 'Which role or team is this for? I’ll send my résumé, with employers, titles, and dates.' },
  { value: 'organization', label: 'Organizational inquiry', prompt: 'What is your organization trying to understand or change?' },
  { value: 'research', label: 'Research collaboration', prompt: 'What question or area of inquiry brings you here?' },
  { value: 'technology', label: 'Technology collaboration', prompt: 'What are you building, or what would you like to build together?' },
  { value: 'access', label: 'Deep-dive access', prompt: 'Which case study would you like to read in depth, and what is it for?' },
  { value: 'teaching', label: 'Teaching or speaking', prompt: 'What would you like to explore together?' },
  { value: 'other', label: 'Something else', prompt: 'What would you like to talk about?' },
] as const
