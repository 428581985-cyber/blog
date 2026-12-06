import type { ThemeName } from './types';

export const ACTIVE_THEME: ThemeName = 'antfu';

export const THEME_META: Record<ThemeName, { label: string; description: string }> = {
  antfu: {
    label: 'Antfu Calm Black',
    description: '对齐 antfu.me 克制气质的纯黑零圆角单栏模板',
  },
};
