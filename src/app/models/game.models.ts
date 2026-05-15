export interface WordPair {
  word: string;
  similar: string;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  pairs: WordPair[];
}

export type GameMode = 'normal' | 'similar';

export type RareEvent = 'none' | 'all-imposters' | 'one-real';

export interface PlayerCard {
  id: number;
  word: string;
  isImposter: boolean;
  hasDifferentWord: boolean;
  hasViewed: boolean;
}

export interface GameConfig {
  playerCount: number;
  mode: GameMode;
  topicIds: string[];
  topicName: string;
  timerMinutes: number;
}

export type GamePhase = 'setup' | 'reveal' | 'active' | 'result';

export interface GameState {
  config: GameConfig;
  players: PlayerCard[];
  currentPlayerIndex: number;
  phase: GamePhase;
  mainWord: string;
  rareEvent: RareEvent;
  imposterIds: number[];
}
