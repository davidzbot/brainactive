/**
 * Shared EN/ZH labels for BrainActive P3 Thinking Skills topics and levels.
 */

const TOPIC_ZH_MAP: Record<string, string> = {
  'all thinking topics': '全部思维领域',
  'numerical thinking': '数理思维',
  'numerical reasoning': '数理思维',
  'numerical_reasoning': '数理思维',
  'logical thinking': '逻辑思维',
  'logical reasoning': '逻辑思维',
  'logical_reasoning': '逻辑思维',
  'pattern & abstract': '图形与抽象',
  'pattern and abstract': '图形与抽象',
  'pattern_abstract': '图形与抽象',
  'visual & spatial': '视觉与空间',
  'visual and spatial': '视觉与空间',
  'spatial reasoning': '视觉与空间',
  'spatial_reasoning': '视觉与空间',
  'verbal reasoning': '语言推理',
  'verbal_reasoning': '语言推理',
  'problem solving': '问题解决',
  'problem_solving': '问题解决',
  'mixed': '综合练习',
  'general': '综合思维',
  'general thinking': '综合思维',
  'reasoning': '思维推理'
}

const LEVEL_ZH_MAP: Record<string, string> = {
  'explore': '探索',
  'think': '思考',
  'challenge': '挑战',
  'master': '大师',
  'mixed': '综合',
  'all': '全部'
}

export function localizeTopic(topic: string | undefined | null, lang: 'en' | 'zh' | string): string {
  const raw = String(topic || '').trim()
  if (!raw) return lang === 'zh' ? '思维推理' : 'Reasoning'
  if (lang !== 'zh') return raw
  return TOPIC_ZH_MAP[raw.toLowerCase()] || raw
}

export function localizeLevel(level: string | undefined | null, lang: 'en' | 'zh' | string): string {
  const raw = String(level || '').trim()
  if (!raw) return lang === 'zh' ? '思考' : 'Think'
  if (lang !== 'zh') return raw
  return LEVEL_ZH_MAP[raw.toLowerCase()] || raw
}
