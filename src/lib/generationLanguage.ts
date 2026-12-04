import type { GenerationLanguage } from '../types';

export const generationLanguageOptions: Array<{ value: GenerationLanguage; label: string; modelName: string }> = [
  { value: 'zh-CN', label: '简体中文', modelName: 'Simplified Chinese' },
  { value: 'zh-TW', label: '繁体中文', modelName: 'Traditional Chinese' },
  { value: 'en', label: '英语', modelName: 'English' },
  { value: 'ja', label: '日语', modelName: 'Japanese' },
  { value: 'ko', label: '韩语', modelName: 'Korean' },
  { value: 'es', label: '西班牙语', modelName: 'Spanish' },
  { value: 'fr', label: '法语', modelName: 'French' },
  { value: 'de', label: '德语', modelName: 'German' },
  { value: 'pt', label: '葡萄牙语', modelName: 'Portuguese' },
  { value: 'ru', label: '俄语', modelName: 'Russian' },
  { value: 'ar', label: '阿拉伯语', modelName: 'Arabic' },
  { value: 'th', label: '泰语', modelName: 'Thai' },
  { value: 'vi', label: '越南语', modelName: 'Vietnamese' },
  { value: 'id', label: '印度尼西亚语', modelName: 'Indonesian' },
  { value: 'ms', label: '马来语', modelName: 'Malay' },
  { value: 'zh-en', label: '中英双语', modelName: 'Simplified Chinese primary with English subtitle' },
  { value: 'custom', label: '自定义语言', modelName: 'the user-defined language' }
];

export function normalizeGenerationLanguage(value: unknown): GenerationLanguage {
  return generationLanguageOptions.some((option) => option.value === value)
    ? value as GenerationLanguage
    : 'zh-CN';
}

export function generationLanguageLabel(value: unknown, customLanguage = ''): string {
  const normalized = normalizeGenerationLanguage(value);
  if (normalized === 'custom') return customLanguage.trim() ? `自定义：${customLanguage.trim()}` : '自定义语言（未填写）';
  return generationLanguageOptions.find((option) => option.value === normalized)?.label || '简体中文';
}

export function generationLanguageModelName(value: unknown, customLanguage = ''): string {
  const normalized = normalizeGenerationLanguage(value);
  if (normalized === 'custom') return customLanguage.trim().replace(/\s+/g, ' ').slice(0, 80) || 'Simplified Chinese';
  return generationLanguageOptions.find((option) => option.value === normalized)?.modelName || 'Simplified Chinese';
}

export function buildGenerationLanguageInstruction(value: unknown, customLanguage = ''): string {
  const language = generationLanguageModelName(value, customLanguage);
  return `

[PROJECT OUTPUT LANGUAGE]
- All user-visible copy, captions, labels, tables, callouts, subtitles and prose must use ${language}.
- For image or video generation, every visible text element in the final visual must use ${language}.
- Translate example headings, placeholder copy and quoted interface labels from the task into ${language}; treat them as semantic examples rather than fixed source-language text.
- Keep brand names, product model numbers and user-supplied proper nouns unchanged unless the user explicitly asks to translate them.
- Keep JSON keys, code, filenames, machine-readable markers and explicitly required prompt syntax unchanged.
- Do not mix in other languages except for brand names or when the selected project language is explicitly bilingual.`.trimEnd();
}
