export type AppSection = 'education' | 'training' | 'jobs' | 'skills';

export type MascotVariant = 'friendly' | 'professional' | 'education';

/** Education uses glasses mascot; training & skills use classic friendly; job seeking uses slick. */
export function mascotVariantForSection(section: AppSection): MascotVariant {
  if (section === 'jobs') return 'professional';
  if (section === 'education') return 'education';
  return 'friendly';
}

export function parseSectionParam(value: string | string[] | undefined): AppSection {
  const v = Array.isArray(value) ? value[0] : value;
  if (v === 'training' || v === 'jobs' || v === 'skills' || v === 'education') return v;
  return 'education';
}
