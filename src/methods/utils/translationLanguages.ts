export type VoiceGender = 'male' | 'female' | 'neutral';

export type TTSSupport = 'excellent' | 'good' | 'moderate' | 'limited' | 'unknown' | 'n/a';

export type LanguageRegion =
  | 'global'
  | 'europe'
  | 'asia'
  | 'south-asia'
  | 'mena'
  | 'africa'
  | 'caucasus'
  | 'central-asia'
  | 'constructed'
  | 'special'
  | 'other';

export interface LanguageMetadata {
  name: string;
  nativeName: string;
  region: LanguageRegion;
  ttsSupport: TTSSupport;
}

export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  region: LanguageRegion;
  ttsSupport: TTSSupport;
}

export interface VoiceOption {
  id: string;
  name: string;
  gender: VoiceGender;
  provider: string;
  language: string;
  style?: string;
}

export interface VoiceSelectionPreference {
  gender: VoiceGender;
  voiceId?: string;
  style?: string;
}

export interface TranslationVoiceConfig {
  voiceGender?: VoiceGender;
  voiceId?: string;
  voiceClone?: {
    provider: 'elevenlabs' | 'playht' | 'coqui' | 'cartesia';
    voiceId: string;
    stability?: number;
    similarity?: number;
  };
  sttNickName?: string;
  llmNickName?: string;
  ttsNickName?: string;
  /** STT used for a speaker whose language the main STT cannot transcribe */
  sttLanguageFallbackNickName?: string;
  /** TTS used for a language the routed voice has no native voice for */
  ttsLanguageFallbackNickName?: string;
  ttsProvider?: string;
  sttParams?: Record<string, string | number | boolean>;
  llmParams?: Record<string, string | number | boolean>;
  ttsParams?: Record<string, string | number | boolean>;
}

export interface TranslationLanguageEntry {
  code: string;
  nickname?: string;
  voiceConfig?: TranslationVoiceConfig;
}

export const SUPPORTED_LANGUAGE_CODES: string[] = [
  'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'ar',
  'hi', 'bn', 'pa', 'te', 'mr', 'ta', 'ur', 'gu', 'kn', 'ml', 'ne', 'si',
  'nl', 'pl', 'tr', 'cs', 'el', 'hu', 'ro', 'sv', 'da', 'fi', 'no', 'sk',
  'uk', 'bg', 'hr', 'et', 'lt', 'lv', 'sl', 'sr', 'bs', 'mk', 'is',
  'ga', 'cy', 'mt', 'lb', 'sq', 'be',
  'he', 'fa', 'ps', 'ku',
  'vi', 'th', 'id', 'ms', 'tl', 'km', 'lo', 'my',
  'sw', 'yo', 'ig', 'ha', 'zu', 'xh', 'af', 'st', 'tn', 'sn', 'am', 'so', 'rw', 'mg', 'ny',
  'ee', 'tw', 'gaa',
  'ka', 'hy', 'az',
  'eu', 'gl', 'ca', 'la', 'eo',
  'kk', 'uz', 'tg', 'ky', 'tk', 'mn',
  'auto',
];

const REGION_BY_LANGUAGE: Record<string, LanguageRegion> = {
  en: 'global', es: 'global', fr: 'europe', de: 'europe', it: 'europe', pt: 'global', ru: 'europe', zh: 'asia', ja: 'asia', ko: 'asia', ar: 'mena',
  hi: 'south-asia', bn: 'south-asia', pa: 'south-asia', te: 'south-asia', mr: 'south-asia', ta: 'south-asia', ur: 'south-asia', gu: 'south-asia', kn: 'south-asia', ml: 'south-asia', ne: 'south-asia', si: 'south-asia',
  nl: 'europe', pl: 'europe', tr: 'europe', cs: 'europe', el: 'europe', hu: 'europe', ro: 'europe', sv: 'europe', da: 'europe', fi: 'europe', no: 'europe', sk: 'europe', uk: 'europe', bg: 'europe', hr: 'europe', et: 'europe', lt: 'europe', lv: 'europe', sl: 'europe', sr: 'europe', bs: 'europe', mk: 'europe', is: 'europe', ga: 'europe', cy: 'europe', mt: 'europe', lb: 'europe', sq: 'europe', be: 'europe',
  he: 'mena', fa: 'mena', ps: 'mena', ku: 'mena',
  vi: 'asia', th: 'asia', id: 'asia', ms: 'asia', tl: 'asia', km: 'asia', lo: 'asia', my: 'asia',
  sw: 'africa', yo: 'africa', ig: 'africa', ha: 'africa', zu: 'africa', xh: 'africa', af: 'africa', st: 'africa', tn: 'africa', sn: 'africa', am: 'africa', so: 'africa', rw: 'africa', mg: 'africa', ny: 'africa', ee: 'africa', tw: 'africa', gaa: 'africa',
  ka: 'caucasus', hy: 'caucasus', az: 'caucasus',
  eu: 'europe', gl: 'europe', ca: 'europe', la: 'europe', eo: 'constructed',
  kk: 'central-asia', uz: 'central-asia', tg: 'central-asia', ky: 'central-asia', tk: 'central-asia', mn: 'central-asia',
  auto: 'special',
};

const TTS_SUPPORT_BY_LANGUAGE: Record<string, TTSSupport> = {
  // Generated from measured language capabilities (system preset); see translationLanguageCapabilities.ts.
  en: 'excellent', es: 'excellent', fr: 'excellent', de: 'excellent', it: 'excellent', pt: 'excellent', ru: 'excellent', zh: 'good',
  ja: 'good', ko: 'excellent', ar: 'excellent', hi: 'excellent', bn: 'excellent', pa: 'excellent', te: 'excellent', mr: 'excellent',
  ta: 'moderate', ur: 'good', gu: 'excellent', kn: 'excellent', ml: 'moderate', ne: 'limited', si: 'limited', nl: 'excellent',
  pl: 'excellent', tr: 'excellent', cs: 'excellent', el: 'excellent', hu: 'excellent', ro: 'moderate', sv: 'excellent', da: 'excellent',
  fi: 'excellent', no: 'good', sk: 'excellent', uk: 'limited', bg: 'moderate', hr: 'excellent', et: 'excellent', lt: 'moderate',
  lv: 'excellent', sl: 'moderate', sr: 'excellent', bs: 'moderate', mk: 'limited', is: 'limited', ga: 'limited', cy: 'moderate',
  mt: 'limited', lb: 'limited', sq: 'moderate', be: 'moderate', he: 'moderate', fa: 'excellent', ps: 'moderate', ku: 'limited',
  vi: 'limited', th: 'excellent', id: 'excellent', ms: 'excellent', tl: 'good', km: 'limited', lo: 'limited', my: 'limited', sw: 'good',
  yo: 'moderate', ig: 'limited', ha: 'limited', zu: 'limited', xh: 'limited', af: 'moderate', st: 'unknown', tn: 'unknown', sn: 'moderate',
  am: 'unknown', so: 'limited', rw: 'limited', mg: 'limited', ny: 'limited', ee: 'unknown', tw: 'unknown', gaa: 'unknown', ka: 'moderate',
  hy: 'moderate', az: 'moderate', eu: 'moderate', gl: 'moderate', ca: 'excellent', la: 'moderate', eo: 'limited', kk: 'moderate',
  tg: 'limited', ky: 'limited', tk: 'limited', mn: 'moderate', uz: 'limited',
  auto: 'n/a',
};

/** Static English language names used as a fallback when Intl.DisplayNames is
 *  unavailable or returns an empty string (e.g. older Hermes on Android). */
const LANGUAGE_NAMES_EN: Record<string, string> = {
  en: 'English', es: 'Spanish', fr: 'French', de: 'German', it: 'Italian',
  pt: 'Portuguese', nl: 'Dutch', ru: 'Russian', zh: 'Chinese', ja: 'Japanese',
  ko: 'Korean', ar: 'Arabic', hi: 'Hindi', bn: 'Bengali', pa: 'Punjabi',
  te: 'Telugu', mr: 'Marathi', ta: 'Tamil', ur: 'Urdu', gu: 'Gujarati',
  kn: 'Kannada', ml: 'Malayalam', ne: 'Nepali', si: 'Sinhala',
  tr: 'Turkish', pl: 'Polish', vi: 'Vietnamese', th: 'Thai',
  id: 'Indonesian', ms: 'Malay', tl: 'Filipino', km: 'Khmer',
  lo: 'Lao', my: 'Burmese',
  sw: 'Swahili', yo: 'Yoruba', ha: 'Hausa', ig: 'Igbo', zu: 'Zulu',
  xh: 'Xhosa', af: 'Afrikaans', st: 'Sesotho', tn: 'Tswana', sn: 'Shona',
  am: 'Amharic', so: 'Somali', rw: 'Kinyarwanda', mg: 'Malagasy',
  ny: 'Chichewa', ee: 'Ewe', tw: 'Twi', gaa: 'Ga',
  he: 'Hebrew', fa: 'Persian', ps: 'Pashto', ku: 'Kurdish',
  uk: 'Ukrainian', el: 'Greek', cs: 'Czech', ro: 'Romanian',
  hu: 'Hungarian', sv: 'Swedish', da: 'Danish', no: 'Norwegian',
  fi: 'Finnish', sk: 'Slovak', bg: 'Bulgarian', hr: 'Croatian',
  et: 'Estonian', lt: 'Lithuanian', lv: 'Latvian', sl: 'Slovenian',
  sr: 'Serbian', bs: 'Bosnian', mk: 'Macedonian', is: 'Icelandic',
  ga: 'Irish', cy: 'Welsh', mt: 'Maltese', lb: 'Luxembourgish',
  sq: 'Albanian', be: 'Belarusian',
  ka: 'Georgian', hy: 'Armenian', az: 'Azerbaijani',
  eu: 'Basque', gl: 'Galician', ca: 'Catalan', la: 'Latin', eo: 'Esperanto',
  kk: 'Kazakh', uz: 'Uzbek', tg: 'Tajik', ky: 'Kyrgyz', tk: 'Turkmen',
  mn: 'Mongolian',
};

const getDisplayName = (code: string, locale: string, fallback: string) => {
  try {
    const displayNames = new Intl.DisplayNames([locale], { type: 'language' });
    const result = displayNames.of(code);
    if (result) return result;
  } catch {
    // Intl.DisplayNames unavailable on this runtime (e.g. older Hermes)
  }
  // Fall back to the static English map, then the uppercase-code fallback.
  return LANGUAGE_NAMES_EN[code] ?? fallback;
};

export const normalizeLanguageCode = (code: string): string => {
  if (!code || typeof code !== 'string') {
    return 'en';
  }

  return code.trim().toLowerCase().split('-')[0];
};

export const isLanguageSupported = (code: string): boolean => {
  const normalized = normalizeLanguageCode(code);
  return SUPPORTED_LANGUAGE_CODES.includes(normalized);
};

export const getLanguageName = (code: string, displayLocale = 'en'): string => {
  const normalized = normalizeLanguageCode(code);
  if (normalized === 'auto') {
    return 'Auto-detect';
  }

  return getDisplayName(normalized, displayLocale, normalized.toUpperCase());
};

export const getLanguageNativeName = (code: string): string => {
  const normalized = normalizeLanguageCode(code);
  if (normalized === 'auto') {
    return 'Auto';
  }

  return getDisplayName(normalized, normalized, getLanguageName(normalized));
};

export const getLanguageMetadata = (code: string): LanguageMetadata => {
  const normalized = normalizeLanguageCode(code);

  return {
    name: getLanguageName(normalized),
    nativeName: getLanguageNativeName(normalized),
    region: REGION_BY_LANGUAGE[normalized] || 'other',
    ttsSupport: TTS_SUPPORT_BY_LANGUAGE[normalized] || 'unknown',
  };
};

export const getSupportedLanguages = (displayLocale = 'en'): LanguageOption[] => {
  return SUPPORTED_LANGUAGE_CODES.map((code) => {
    const metadata = getLanguageMetadata(code);
    return {
      code,
      name: getLanguageName(code, displayLocale),
      nativeName: metadata.nativeName,
      region: metadata.region,
      ttsSupport: metadata.ttsSupport,
    };
  }).sort((left, right) => left.name.localeCompare(right.name));
};

/**
 * Curated list of the most widely-supported language codes for real-time translation.
 * This set covers the languages supported by major STT/TTS/translation providers
 * (Google, Azure, Deepgram, OpenAI, DeepL, etc.) and is the default shown in UI pickers.
 * Use getSupportedLanguages() if you need the full extended list.
 */
export const COMMON_LANGUAGE_CODES: string[] = [
  'en', 'es', 'fr', 'de', 'it', 'pt', 'nl', 'ru', 'zh', 'ja', 'ko', 'ar',
  'hi', 'bn', 'tr', 'pl', 'vi', 'th', 'id', 'ms',
  'sw', 'yo', 'ha', 'ig', 'zu', 'am', 'tw',
  'he', 'fa', 'uk', 'el', 'cs', 'ro', 'hu', 'sv', 'da', 'no', 'fi',
];

/**
 * Returns the curated list of commonly-supported languages for translation UI pickers.
 * Sorted alphabetically by display name.
 */
export const getCommonLanguages = (displayLocale = 'en'): LanguageOption[] => {
  return COMMON_LANGUAGE_CODES.map((code) => {
    const metadata = getLanguageMetadata(code);
    return {
      code,
      name: getLanguageName(code, displayLocale),
      nativeName: metadata.nativeName,
      region: metadata.region,
      ttsSupport: metadata.ttsSupport,
    };
  }).sort((left, right) => left.name.localeCompare(right.name));
};

export type TTSProvider =
  | 'fish'
  | 'sarvam'
  | 'xai'
  | 'deepgram'
  | 'openai'
  | 'azure'
  | 'google'
  | 'aws'
  | 'elevenlabs'
  | 'playht'
  | 'cartesia'
  | 'rime'
  | 'kokoro'
  | 'gemini'
  | 'assemblyai';

export const TTS_PROVIDERS: Record<TTSProvider, { name: string; supportsSSML: boolean; multilingual?: boolean; isDefault?: boolean }> = {
  fish: { name: 'Fish Audio', supportsSSML: false, multilingual: true },
  sarvam: { name: 'Sarvam Bulbul', supportsSSML: false, multilingual: true },
  xai: { name: 'xAI', supportsSSML: false, multilingual: true },
  deepgram: { name: 'Deepgram Aura', supportsSSML: false, isDefault: true },
  openai: { name: 'OpenAI TTS', supportsSSML: false, multilingual: true },
  azure: { name: 'Azure Neural TTS', supportsSSML: true },
  google: { name: 'Google Cloud TTS', supportsSSML: true },
  aws: { name: 'AWS Polly', supportsSSML: true },
  elevenlabs: { name: 'ElevenLabs', supportsSSML: false, multilingual: true },
  playht: { name: 'PlayHT', supportsSSML: false, multilingual: true },
  cartesia: { name: 'Cartesia Sonic', supportsSSML: false, multilingual: true },
  rime: { name: 'Rime AI', supportsSSML: false, multilingual: true },
  kokoro: { name: 'Kokoro', supportsSSML: false, multilingual: true },
  gemini: { name: 'Google Gemini TTS', supportsSSML: false, multilingual: true },
  assemblyai: { name: 'AssemblyAI', supportsSSML: false },
};

export interface SocketVoiceResponse {
  provider: string;
  language: string;
  voices: { male: VoiceOption[]; female: VoiceOption[]; neutral?: VoiceOption[] };
  schemaVersion?: number;
  status?: string;
  model?: string | null;
  truncated?: boolean;
  providers?: Record<string, unknown>;
  error?: string;
}

// Server catalogue is authoritative: no manufactured placeholder voice IDs.
export const getAvailableVoices = (_language: string, _provider: TTSProvider | string = 'deepgram'): { male: VoiceOption[]; female: VoiceOption[] } => ({ male: [], female: [] });

export function fetchVoicesViaSocket(
  socket: { emit: (event: string, data: unknown, callback?: (response: SocketVoiceResponse) => void) => void },
  provider: TTSProvider | string = 'deepgram',
  language: string = 'en',
  roomName?: string
): Promise<SocketVoiceResponse> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (response: SocketVoiceResponse) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      if (!response || typeof response !== 'object' || typeof response.provider !== 'string') {
        response = { provider: '', language, voices: { male: [], female: [], neutral: [] }, status: 'unavailable', error: 'Invalid voice response' };
      }
      const valid = (rows: unknown, gender: VoiceGender): VoiceOption[] => Array.isArray(rows)
        ? rows.flatMap(v => {
          const voice = typeof v === 'string' ? { id: v, name: v } : v;
          return voice && typeof voice.id === 'string' && typeof voice.name === 'string'
            ? [{ ...voice, gender, provider: response.provider, language }] : [];
        }) : [];
      resolve({ ...response, language, voices: {
        male: valid(response.voices?.male, 'male'), female: valid(response.voices?.female, 'female'),
        neutral: valid(response.voices?.neutral, 'neutral'),
      } });
    };
    const timeout = setTimeout(() => finish({ provider: '', language,
      voices: { male: [], female: [], neutral: [] }, status: 'unavailable', error: 'Voice request timed out' }), 20000);
    try {
      socket.emit('translation:getVoices', { provider, language, ...(roomName ? { roomName } : {}) }, finish);
    } catch (_) {
      finish({ provider: '', language, voices: { male: [], female: [], neutral: [] }, status: 'unavailable', error: 'Voice request unavailable' });
    }
  });
}

export const fetchLanguagesViaSocket = (
  socket: { emit: (event: string, data: unknown, callback?: (response: { languages?: LanguageOption[] }) => void) => void },
  displayLocale: string = 'en'
): Promise<LanguageOption[]> => {
  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      resolve(getSupportedLanguages(displayLocale));
    }, 5000);

    socket.emit('translation:getLanguages', { displayLocale }, (response: { languages?: LanguageOption[] }) => {
      clearTimeout(timeout);
      resolve(response?.languages?.length ? response.languages : getSupportedLanguages(displayLocale));
    });
  });
};

// Measured per-language capabilities (speak / captions / voice) for language pickers.
export * from './translationLanguageCapabilities';
