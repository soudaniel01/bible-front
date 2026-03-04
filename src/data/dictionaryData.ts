import { DictionaryTerm } from './dictionary';
import baseTerms from './dicionario_base.json';
import premiumTerms from './dicionario_premium.json';

interface PremiumRef {
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd?: number;
}

interface RawPremiumTerm {
  term: string;
  slug: string;
  shortDefinition: string;
  definition: string;
  references: PremiumRef[] | string[];
  relatedTerms: string[];
  tags: string[];
  source?: string;
  lang?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface RawBaseTerm {
  term: string;
  slug: string;
  shortDefinition: string;
  definition: string;
  references: string[];
  relatedTerms: string[];
  tags: string[];
  source?: string;
  lang?: string;
  createdAt?: string;
}

function formatRef(ref: PremiumRef): string {
  const bookMap: Record<string, string> = {
    gn: 'Gn', ex: 'Êx', lv: 'Lv', nm: 'Nm', dt: 'Dt',
    js: 'Js', jz: 'Jz', rt: 'Rt', '1sm': '1Sm', '2sm': '2Sm',
    '1rs': '1Rs', '2rs': '2Rs', '1cr': '1Cr', '2cr': '2Cr',
    ed: 'Ed', ne: 'Ne', et: 'Et', jo: 'Jó', sl: 'Sl',
    pv: 'Pv', ec: 'Ec', ct: 'Ct', is: 'Is', jr: 'Jr',
    lm: 'Lm', ez: 'Ez', dn: 'Dn', os: 'Os', jl: 'Jl',
    am: 'Am', ob: 'Ob', jn: 'Jn', mq: 'Mq', na: 'Na',
    hc: 'Hc', sf: 'Sf', ag: 'Ag', zc: 'Zc', ml: 'Ml',
    mt: 'Mt', mc: 'Mc', lc: 'Lc', jo2: 'Jo', at: 'At',
    rm: 'Rm', '1co': '1Co', '2co': '2Co', gl: 'Gl', ef: 'Ef',
    fp: 'Fp', cl: 'Cl', '1ts': '1Ts', '2ts': '2Ts',
    '1tm': '1Tm', '2tm': '2Tm', tt: 'Tt', fm: 'Fm',
    hb: 'Hb', tg: 'Tg', '1pe': '1Pe', '2pe': '2Pe',
    '1jo': '1Jo', '2jo': '2Jo', '3jo': '3Jo', jd: 'Jd', ap: 'Ap',
  };
  const bookName = bookMap[ref.book] || ref.book.toUpperCase();
  const verse = ref.verseEnd && ref.verseEnd !== ref.verseStart
    ? `${ref.verseStart}-${ref.verseEnd}`
    : `${ref.verseStart}`;
  return `${bookName} ${ref.chapter}:${verse}`;
}

function convertPremiumRefs(refs: PremiumRef[] | string[]): string[] {
  if (!refs || refs.length === 0) return [];
  if (typeof refs[0] === 'string') return refs as string[];
  return (refs as PremiumRef[]).map(formatRef);
}

function buildDictionary(): DictionaryTerm[] {
  // Index premium terms by slug for O(1) lookup
  const premiumMap = new Map<string, RawPremiumTerm>();
  for (const t of premiumTerms as RawPremiumTerm[]) {
    premiumMap.set(t.slug, t);
  }

  const seen = new Set<string>();
  const result: DictionaryTerm[] = [];
  let id = 1;

  // First add all premium terms (richer definitions)
  for (const t of premiumTerms as RawPremiumTerm[]) {
    seen.add(t.slug);
    result.push({
      id: `term-${id++}`,
      term: t.term,
      slug: t.slug,
      shortDefinition: t.shortDefinition,
      definition: t.definition,
      references: convertPremiumRefs(t.references),
      relatedTerms: t.relatedTerms || [],
      tags: t.tags || [],
    });
  }

  // Then add base terms not in premium
  for (const t of baseTerms as RawBaseTerm[]) {
    if (seen.has(t.slug)) continue;
    seen.add(t.slug);
    result.push({
      id: `term-${id++}`,
      term: t.term,
      slug: t.slug,
      shortDefinition: t.shortDefinition,
      definition: t.definition,
      references: t.references || [],
      relatedTerms: t.relatedTerms || [],
      tags: t.tags || [],
    });
  }

  // Sort alphabetically
  result.sort((a, b) => a.term.localeCompare(b.term, 'pt-BR'));

  return result;
}

export const expandedDictionary: DictionaryTerm[] = buildDictionary();
