/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Quality {
  title: string;
  desc: string;
  interactiveTitle: string;
  interactivePrompt: string;
}

export interface Paradigm {
  id: string;
  num: number;
  title: string;
  subTitle: string;
  intro: string;
  firstQuality: Quality;
  secondQuality: Quality;
  systemicMeaning?: string; // Optional helper or summarized
  theme: {
    bg: string;
    cardBg: string;
    text: string;
    primary: string;
    accent: string;
    lightAccent: string;
    ring: string;
    gradient: string;
  };
  iconName: string; // Used for dynamic Lucide icons mapping
}

export interface ComparisonRow {
  paradigm: string;
  id: string;
  q1: string;
  q2: string;
  mechanism: string;
  status: string;
}

export interface Citation {
  num: number;
  title: string;
  url: string;
  category: 'biblical' | 'christian' | 'buddhist' | 'stoic' | 'loa' | 'simulation' | 'gemini' | 'general';
}

export interface AlignmentState {
  [paradigmId: string]: {
    q1: number; // 0 to 10
    q2: number; // 0 to 10
  };
}
