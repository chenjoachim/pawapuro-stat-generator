export interface Traits {
  R: number; // Reaction
  S: number; // Stability
  D: number; // Detail-mindedness
  P: number; // Burst Power
  T: number; // Stamina
  B: number; // Brain Speed
  A: number; // Action-taking
  C: number; // Clutch Reliability
  E: number; // Social Presence
  K: number; // Weird Creativity
}

export interface BatterStats {
  meet: number;
  power: number;
  run: number;
  arm: number;
  defense: number;
  catching: number;
}

export interface BreakingBall {
  name: string;
  level: number;
}

export interface PitcherStats {
  velocity: number;
  control: number;
  stamina: number;
  breakingBallPoints: number;
  suggestedBreakingBalls: BreakingBall[];
}

export interface PlayerResult {
  name: string;
  traits: Traits;
  batterStats: BatterStats;
  pitcherStats: PitcherStats;
}

export const TRAIT_QUESTIONS: Record<keyof Traits, { label: string; question: string }> = {
  R: {
    label: 'R — Reaction',
    question: '你丟一個臨時話題、梗、問題給他，他通常接得快嗎？',
  },
  S: {
    label: 'S — Stability',
    question: '你約他、交代他事情、或期待他回覆時，他可靠嗎？',
  },
  D: {
    label: 'D — Detail-mindedness',
    question: '他會注意到你沒明講的小細節嗎？',
  },
  P: {
    label: 'P — Burst Power',
    question: '他會不會偶爾突然做出很猛、很有衝擊力的事？',
  },
  T: {
    label: 'T — Stamina',
    question: '跟他出去、聊天、做事時，他的續航力強嗎？',
  },
  B: {
    label: 'B — Brain Speed',
    question: '你跟他討論事情時，他能不能很快抓到重點？',
  },
  A: {
    label: 'A — Action-taking',
    question: '他是不是那種想到就會真的去做的人？',
  },
  C: {
    label: 'C — Clutch Reliability',
    question: '你真的需要幫忙或心情很差時，他靠得住嗎？',
  },
  E: {
    label: 'E — Social Presence',
    question: '他在一群人裡存在感強嗎？',
  },
  K: {
    label: 'K — Weird Creativity',
    question: '他會不會有一些很不像普通人的想法或習慣？',
  },
};
