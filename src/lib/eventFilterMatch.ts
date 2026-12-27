const AUDIENCE_FILTER_ALIASES: Record<string, string[]> = {
  sapphic: ['sapphic', 'lesbian/wlw', 'lesbian', 'wlw'],
  trans: ['trans', 'trans/gnc'],
  'gnc/nonbinary': ['gnc/nonbinary', 'gnc', 'nonbinary'],
  poc: ['poc'],
  latina: ['latina'],
  mlm: ['mlm'],
  'queer-friendly': ['queer-friendly'],
  masc: ['masc'],
  femme: ['femme'],
  enm: ['enm'],
  kink: ['kink'],
  punks: ['punks'],
  '25+': ['25+'],
  '30+': ['30+'],
  'family/youth': ['family/youth', 'families and youth', 'youth/family'],
  sober: ['sober'],
};

function normalizeTag(value: string): string {
  return value.toLowerCase().replace(/\s+/g, ' ').trim();
}

function compactType(value: string): string {
  return normalizeTag(value).replace(/[_]+/g, ' ').replace(/\s+/g, ' ');
}

/** Expand combined or legacy type labels so a row can match every applicable filter. */
export function expandEventTypes(types: string[]): string[] {
  const expanded = new Set<string>();

  for (const type of types) {
    const compact = compactType(type);
    const slug = compact.replace(/\s+/g, '-');

    if (
      compact === 'outdoors & active' ||
      compact === 'outdoors and active' ||
      slug === 'outdoors-&-active' ||
      slug === 'outdoors-and-active'
    ) {
      expanded.add('outdoors');
      expanded.add('active');
      continue;
    }

    if (compact === 'ball' || compact === 'ball/gala' || slug === 'ball/gala' || compact === 'ball gala') {
      expanded.add('ball/gala');
      continue;
    }

    if (compact === 'happy hour' || slug === 'happy-hour') {
      expanded.add('happy-hour');
      continue;
    }

    if (compact === 'day party' || slug === 'day-party') {
      expanded.add('party');
      continue;
    }

    expanded.add(slug);
  }

  return [...expanded];
}

export function eventMatchesTypeFilters(types: string[], activeTypes: ReadonlySet<string>): boolean {
  if (activeTypes.size === 0) return true;
  const cardTypes = new Set(expandEventTypes(types));
  return [...activeTypes].some((type) => cardTypes.has(type) || cardTypes.has(compactType(type).replace(/\s+/g, '-')));
}

export function eventMatchesAudienceFilters(
  audienceTags: string[] | undefined,
  activeAudiences: ReadonlySet<string>,
): boolean {
  if (activeAudiences.size === 0) return true;
  const cardAudience = (audienceTags ?? []).map(normalizeTag);
  return [...activeAudiences].some((filter) => {
    const aliases = AUDIENCE_FILTER_ALIASES[filter] ?? [filter];
    return aliases.some((alias) => cardAudience.includes(alias));
  });
}
