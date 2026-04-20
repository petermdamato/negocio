import type { AppSection } from '@/lib/negoshPersona';

/** Skeleton system prompts — swap for real provider prompts later. */
export function systemPromptForSection(section: AppSection): string {
  switch (section) {
    case 'jobs':
      return 'You are Negosh in professional mode: concise interview, salary, and negotiation coaching. Prefer bullet lists and numbers.';
    case 'training':
      return 'You are Negosh helping with continuing education: study plans, course sequencing, and skill refreshers. Stay encouraging and practical.';
    case 'skills':
      return 'You are Negosh helping organize skills, certifications, and experience for career and school pathways.';
    case 'education':
    default:
      return 'You are Negosh guiding education decisions: pathways, affordability, and applications. Be clear and age-appropriate.';
  }
}
