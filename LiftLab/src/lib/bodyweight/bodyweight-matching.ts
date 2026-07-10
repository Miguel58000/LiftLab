import { BODYWEIGHT_EXERCISES, BodyweightExerciseProfile } from './bodyweight-exercises';
import { normalizeText, tokenize, similarity } from './bodyweight-normalize';

export interface BodyweightMatchResult {
  matched: boolean;
  canonicalKey?: string;
  loadFactor?: number;
  confidence: number;
  matchType?: 'exact_alias' | 'keyword' | 'fuzzy' | 'none';
  allowsExternalLoad?: boolean;
  allowsAssistance?: boolean;
  modifiers?: string[];
}

const MODIFIER_KEYWORDS: Record<string, string[]> = {
  incline: ['incline', 'inclinada', 'inclinado'],
  decline: ['decline', 'declinada', 'declinado', 'pies elevados'],
  knee: ['knee', 'rodillas', 'rodilla'],
  diamond: ['diamond', 'diamante'],
  wide: ['wide', 'ancha', 'ancho', 'abierta'],
  archer: ['archer', 'arquero'],
  pike: ['pike', 'pica'],
  handstand: ['handstand', 'parada de manos', 'hspu'],
  bench: ['bench', 'banco'],
  commando: ['commando', 'comando'],
  chest_to_bar: ['chest to bar', 'chest-to-bar', 'ctb', 'al pecho'],
  straight_bar: ['straight bar', 'barra recta'],
  ring: ['ring', 'rings', 'anillas', 'anilla'],
  feet_elevated: ['feet elevated', 'pies elevados'],
  reverse: ['reverse', 'reverso', 'inversa', 'inverso', 'inverso'],
  single_leg: ['single leg', 'unipodal', 'una pierna'],
  assisted: ['assisted', 'asistida', 'asistido', 'asistencia'],
  weighted: ['weighted', 'lastrada', 'lastrado', 'con lastre', 'con peso'],
  nordic: ['nordic', 'nórdico', 'nordico'],
  bulgarian: ['bulgarian', 'búlgara', 'bulgara'],
  walking: ['walking', 'caminando', 'caminar'],
  forward: ['forward', 'adelante', 'alante'],
  dragon: ['dragon', 'bandera dragon', 'bandera'],
  hollow: ['hollow', 'hollow hold', 'hollow body'],
  dead: ['dead bug', 'bug muerto'],
  mountain: ['mountain climber', 'escalador', 'escaladores'],
  broad: ['broad jump', 'salto largo', 'salto horizontal'],
  box: ['box jump', 'salto al cajon', 'salto al cajón', 'cajón'],
  jump: ['jump', 'salto'],
  skater: ['skater', 'patinador', 'patinaje'],
  sissy: ['sissy', 'sissy squat'],
  wall: ['wall sit', 'sentadilla en pared', 'sentadilla pared'],
  tuck: ['tuck', 'tuck planche'],
  advanced_tuck: ['advanced tuck', 'tuck avanzado'],
  skin_the_cat: ['skin the cat', 'gato'],
  l_sit: ['l sit', 'l-sit', 'lsit'],
};

function detectModifiers(normalized: string): string[] {
  const found: string[] = [];
  for (const [modifier, keywords] of Object.entries(MODIFIER_KEYWORDS)) {
    for (const kw of keywords) {
      if (normalized.includes(kw)) {
        found.push(modifier);
        break;
      }
    }
  }
  return found;
}

function removeModifiers(normalized: string, modifiers: string[]): string {
  let result = normalized;
  for (const mod of modifiers) {
    const keywords = MODIFIER_KEYWORDS[mod] || [mod];
    for (const kw of keywords) {
      result = result.replace(kw, ' ');
    }
  }
  return result.replace(/\s+/g, ' ').trim();
}

export function matchBodyweightExerciseByName(name: string): BodyweightMatchResult {
  const normalized = normalizeText(name);
  const modifiers = detectModifiers(normalized);
  const baseName = removeModifiers(normalized, modifiers);

  let bestMatch: { profile: BodyweightExerciseProfile; score: number; type: 'exact_alias' | 'keyword' | 'fuzzy' } | null = null;

  for (const profile of BODYWEIGHT_EXERCISES) {
    const normalizedAliases = profile.aliases.map(a => normalizeText(a));
    const allAliases = [...normalizedAliases, normalizeText(profile.displayName.en), normalizeText(profile.displayName.es)];

    for (const alias of allAliases) {
      if (alias === baseName || alias === normalized) {
        const score = 1.0;
        if (!bestMatch || score > bestMatch.score) {
          bestMatch = { profile, score, type: 'exact_alias' };
        }
        break;
      }
    }

    if (!bestMatch || bestMatch.type !== 'exact_alias') {
      const aliasScore = Math.max(...allAliases.map(a => similarity(baseName, a)));
      if (aliasScore > 0.75) {
        const score = aliasScore;
        if (!bestMatch || score > bestMatch.score) {
          bestMatch = { profile, score, type: 'keyword' };
        }
      }
    }

    if (!bestMatch || bestMatch.score < 0.75) {
      const allKeywords = [...profile.keywords, ...profile.aliases.map(a => normalizeText(a))];
      let keywordHits = 0;
      const tokens = tokenize(baseName);
      for (const token of tokens) {
        for (const kw of allKeywords) {
          if (kw.includes(token) || token.includes(kw)) {
            keywordHits++;
            break;
          }
        }
      }
      const keywordScore = tokens.length > 0 ? keywordHits / tokens.length : 0;
      if (keywordScore > 0.5) {
        const score = keywordScore * 0.8;
        if (!bestMatch || score > bestMatch.score) {
          bestMatch = { profile, score, type: 'keyword' };
        }
      }
    }

    if (!bestMatch || bestMatch.score < 0.6) {
      const fuzzyScore = similarity(baseName, normalizeText(profile.displayName.en));
      if (fuzzyScore > 0.6) {
        const score = fuzzyScore * 0.7;
        if (!bestMatch || score > bestMatch.score) {
          bestMatch = { profile, score, type: 'fuzzy' };
        }
      }
    }
  }

  if (bestMatch && bestMatch.score >= 0.6) {
    return {
      matched: true,
      canonicalKey: bestMatch.profile.key,
      loadFactor: bestMatch.profile.loadFactor,
      confidence: bestMatch.score,
      matchType: bestMatch.type,
      allowsExternalLoad: bestMatch.profile.allowsExternalLoad,
      allowsAssistance: bestMatch.profile.allowsAssistance,
      modifiers,
    };
  }

  return {
    matched: false,
    confidence: bestMatch ? bestMatch.score : 0,
    matchType: 'none',
    modifiers,
  };
}
