import { Injectable, signal, computed } from '@angular/core';
import { GameState, GameConfig, PlayerCard, RareEvent, Topic, WordPair } from '../models/game.models';
import wordsData from '../../assets/data/words.json';

@Injectable({ providedIn: 'root' })
export class GameService {
  readonly topics: Topic[] = wordsData.topics as Topic[];

  private _state = signal<GameState | null>(null);
  private _roundOffset = signal(0);

  readonly state = this._state.asReadonly();

  readonly currentPlayer = computed(() => {
    const s = this._state();
    return s ? (s.players[s.currentPlayerIndex] ?? null) : null;
  });

  getTopicById(id: string): Topic | undefined {
    return this.topics.find(t => t.id === id);
  }

  startGame(config: GameConfig): void {
    const pool = this.buildPool(config.topicIds);
    const pair = pool[Math.floor(Math.random() * pool.length)];
    const rareEvent = this.rollRareEvent();
    let players = this.buildPlayers(config, pair, rareEvent);

    // Rotate reveal order so a different player goes first each round
    const offset = this._roundOffset() % config.playerCount;
    if (offset > 0) {
      players = [...players.slice(offset), ...players.slice(0, offset)];
    }

    this._state.set({
      config,
      players,
      currentPlayerIndex: 0,
      phase: 'reveal',
      mainWord: pair.word,
      rareEvent,
      imposterIds: players.filter(p => p.isImposter).map(p => p.id),
    });
  }

  // Re-run with same config, advance rotation by one seat
  playAgain(): void {
    const config = this._state()?.config;
    if (!config) return;
    this._roundOffset.update(v => v + 1);
    this.startGame(config);
  }

  private buildPool(topicIds: string[]): WordPair[] {
    const sources = topicIds.length > 0
      ? topicIds.map(id => this.getTopicById(id)).filter((t): t is Topic => !!t)
      : this.topics;
    return sources.flatMap(t => t.pairs);
  }

  private rollRareEvent(): RareEvent {
    const r = Math.random();
    if (r < 1 / 50) return 'all-imposters';
    if (r < 2 / 50) return 'one-real';
    return 'none';
  }

  private buildPlayers(config: GameConfig, pair: WordPair, rareEvent: RareEvent): PlayerCard[] {
    const count = config.playerCount;
    const impIdx  = Math.floor(Math.random() * count);
    const realIdx = Math.floor(Math.random() * count);

    return Array.from({ length: count }, (_, i) => {
      let word: string;
      let isImposter: boolean;
      let hasDifferentWord = false;

      if (rareEvent === 'all-imposters') {
        word = 'НАТРАПНИК'; isImposter = true;
      } else if (rareEvent === 'one-real') {
        isImposter = i !== realIdx;
        word = isImposter ? 'НАТРАПНИК' : pair.word;
      } else {
        isImposter = i === impIdx;
        if (isImposter) {
          if (config.mode === 'similar') { word = pair.similar; hasDifferentWord = true; }
          else { word = 'НАТРАПНИК'; }
        } else {
          word = pair.word;
        }
      }

      return { id: i + 1, word, isImposter, hasDifferentWord, hasViewed: false };
    });
  }

  markCurrentPlayerViewed(): void {
    this._state.update(s => {
      if (!s) return s;
      const players = s.players.map((p, i) =>
        i === s.currentPlayerIndex ? { ...p, hasViewed: true } : p
      );
      return { ...s, players };
    });
  }

  nextPlayer(): void {
    this._state.update(s => s ? { ...s, currentPlayerIndex: s.currentPlayerIndex + 1 } : s);
  }

  startActivePhase(): void {
    this._state.update(s => s ? { ...s, phase: 'active' } : s);
  }

  reset(): void {
    this._state.set(null);
    this._roundOffset.set(0);
  }
}
