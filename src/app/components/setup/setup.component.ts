import { Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { GameService } from '../../services/game.service';
import { GameMode, Topic } from '../../models/game.models';

@Component({
  selector: 'app-setup',
  standalone: true,
  template: `
    <div class="page">

      <header class="hdr">
        <div class="logo-row">
          <div class="logo-eye">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3.5"/>
              <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>
            </svg>
          </div>
          <div class="logo-txt">
            <span class="logo-main">НАТРАПНИК</span>
            <span class="logo-sub">Кој се криe меѓу вас?</span>
          </div>
        </div>
      </header>

      <!-- Players -->
      <div class="card">
        <div class="card-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          ИГРАЧИ
        </div>
        <div class="player-row">
          <button class="circ-btn" (click)="dec()" [disabled]="n()<=2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <span class="big-n">{{ n() }}</span>
          <button class="circ-btn" (click)="inc()" [disabled]="n()>=12">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
      </div>

      <!-- Mode -->
      <div class="card">
        <div class="card-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15.5" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="18.5" cy="11" r="1" fill="currentColor" stroke="none"/></svg>
          РЕЖИМ
        </div>
        <div class="mode-row">
          <button class="mode-btn" [class.active]="mode()==='normal'" (click)="mode.set('normal')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/><line x1="18" y1="7" x2="22" y2="7" stroke-width="2.5"/></svg>
            <span class="mn">НАТРАПНИК</span>
            <span class="ms">Нема збор</span>
          </button>
          <button class="mode-btn" [class.active]="mode()==='similar'" (click)="mode.set('similar')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>
            <span class="mn">СЛИЧЕН ЗБОР</span>
            <span class="ms">Различен збор</span>
          </button>
        </div>
      </div>

      <!-- Timer -->
      <div class="card">
        <div class="card-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ВРЕМЕ ЗА ДИСКУСИЈА
        </div>
        <div class="timer-options">
          @for (m of timerOptions; track m) {
            <button class="timer-opt" [class.active]="timerMin() === m" (click)="timerMin.set(m)">
              {{ m }}<span class="min-label">мин</span>
            </button>
          }
        </div>
      </div>

      <!-- Topics -->
      <div class="card">
        <div class="card-label-row">
          <div class="card-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            ТЕМИ
          </div>
          <div class="topic-meta">
            @if (sel().length === 0) {
              <span class="meta-pill neutral">СЛУЧАЈНА</span>
            } @else if (isAll()) {
              <span class="meta-pill all">СИТЕ — {{ topics.length }}</span>
            } @else {
              <span class="meta-pill some">{{ sel().length }} ИЗБРАНИ</span>
            }
            <button class="all-btn" (click)="toggleAll()">{{ isAll() ? 'РЕСЕТ' : 'СИТЕ' }}</button>
          </div>
        </div>
        <div class="topic-grid">
          @for (t of topics; track t.id) {
            <button class="topic-btn" [class.active]="isSel(t.id)" (click)="toggle(t.id)">
              {{ t.name.toUpperCase() }}
            </button>
          }
        </div>
      </div>

      <button class="start-btn" (click)="start()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        ЗАПОЧНИ
      </button>

      <p class="note">1/50 шанса за посебен настан</p>
    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
      padding: 20px 14px 40px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    /* HEADER */
    .hdr { padding: 8px 0 4px; }

    .logo-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .logo-eye {
      width: 52px;
      height: 52px;
      background: linear-gradient(135deg, var(--tq-main), var(--tq-dark));
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      flex-shrink: 0;
    }

    .logo-eye svg { width: 28px; height: 28px; }

    .logo-txt {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .logo-main {
      font-size: 26px;
      font-weight: 700;
      letter-spacing: 5px;
      color: var(--tq-text);
      line-height: 1;
    }

    .logo-sub {
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 1.5px;
      color: var(--tq-muted);
      opacity: 1;
      text-transform: uppercase;
    }

    /* CARD */
    .card {
      background: var(--tq-surface);
      border: 2px solid var(--tq-pale);
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: border-color 0.2s;
    }

    .card:focus-within { border-color: var(--tq-light); }

    .card-label {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      color: var(--tq-dark);
      text-transform: uppercase;
    }

    .card-label svg { width: 14px; height: 14px; }

    .card-label-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    /* PLAYERS */
    .player-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
    }

    .circ-btn {
      width: 40px;
      height: 40px;
      border: 2px solid var(--tq-main);
      background: var(--tq-surface);
      color: var(--tq-main);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s, color 0.15s, transform 0.1s;
    }

    .circ-btn svg { width: 18px; height: 18px; }

    .circ-btn:hover:not(:disabled) {
      background: var(--tq-main);
      color: white;
      transform: scale(1.08);
    }

    .circ-btn:disabled { opacity: 0.22; cursor: not-allowed; }

    .big-n {
      font-size: 56px;
      font-weight: 700;
      color: var(--tq-text);
      min-width: 60px;
      text-align: center;
      line-height: 1;
    }

    /* MODE */
    .mode-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

    .mode-btn {
      border: 2px solid var(--tq-pale);
      background: var(--tq-surface);
      padding: 14px 8px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      color: var(--tq-text);
      transition: border-color 0.15s, background 0.15s, transform 0.12s;
    }

    .mode-btn svg { width: 22px; height: 22px; color: var(--tq-medium); }

    .mode-btn .mn { font-size: 11px; font-weight: 700; letter-spacing: 1.5px; }
    .mode-btn .ms { font-size: 10px; font-weight: 500; color: var(--tq-medium); }

    .mode-btn.active {
      border-color: var(--tq-main);
      background: var(--tq-faint);
    }

    .mode-btn.active svg { color: var(--tq-dark); }
    .mode-btn:hover { transform: translateY(-2px); }

    /* TOPICS */
    .topic-meta {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .meta-pill {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1px;
      padding: 3px 9px;
      border: 1.5px solid;
    }

    .meta-pill.neutral { border-color: var(--tq-light); color: var(--tq-dark); }
    .meta-pill.all { border-color: var(--tq-dark); background: var(--tq-dark); color: white; }
    .meta-pill.some { border-color: var(--tq-main); background: var(--tq-main); color: white; }

    .all-btn {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1px;
      border: 1.5px solid var(--tq-dark);
      background: var(--tq-surface);
      color: var(--tq-dark);
      padding: 3px 10px;
      cursor: pointer;
      transition: background 0.12s, color 0.12s;
    }

    .all-btn:hover { background: var(--tq-dark); color: white; }

    .topic-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 5px;
      max-height: 252px;
      overflow-y: auto;
    }

    .topic-btn {
      border: 1.5px solid var(--tq-pale);
      background: var(--tq-surface);
      padding: 8px 6px;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 1px;
      color: var(--tq-text);
      cursor: pointer;
      transition: all 0.12s;
      text-align: center;
    }

    .topic-btn.active {
      border-color: var(--tq-main);
      background: linear-gradient(135deg, var(--tq-main), var(--tq-dark));
      color: white;
    }

    .topic-btn:hover:not(.active) {
      border-color: var(--tq-medium);
      background: var(--tq-faint);
    }

    /* TIMER OPTIONS */
    .timer-options {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .timer-opt {
      border: 2px solid var(--tq-pale);
      background: var(--tq-surface);
      color: var(--tq-text);
      padding: 10px 0;
      width: 56px;
      font-size: 18px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1px;
      transition: border-color 0.12s, background 0.12s, transform 0.1s;
    }

    .min-label {
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 1px;
      color: var(--tq-medium);
    }

    .timer-opt.active {
      border-color: var(--tq-main);
      background: linear-gradient(135deg, var(--tq-main), var(--tq-dark));
      color: white;
    }

    .timer-opt.active .min-label { color: rgba(255,255,255,0.75); }

    .timer-opt:hover:not(.active) {
      border-color: var(--tq-medium);
      background: var(--tq-faint);
      transform: translateY(-2px);
    }

    /* START */
    .start-btn {
      background: linear-gradient(135deg, var(--tq-main), var(--tq-deep));
      color: white;
      border: none;
      padding: 18px;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: opacity 0.15s, transform 0.12s;
      box-shadow: 0 4px 20px rgba(13,217,204,0.3);
    }

    .start-btn svg { width: 17px; height: 17px; }
    .start-btn:hover { opacity: 0.92; transform: translateY(-2px); }
    .start-btn:active { transform: translateY(0); }

    .note {
      text-align: center;
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 1.5px;
      color: var(--tq-muted);
      opacity: 0.8;
      text-transform: uppercase;
    }
  `]
})
export class SetupComponent {
  private router = inject(Router);
  private svc = inject(GameService);

  readonly topics: Topic[] = this.svc.topics;
  readonly timerOptions = [1, 2, 3, 5, 7, 10];
  readonly n = signal(4);
  readonly mode = signal<GameMode>('normal');
  readonly timerMin = signal(3);
  readonly sel = signal<string[]>([]);

  readonly isAll = computed(() => this.sel().length === this.topics.length);

  dec() { if (this.n() > 2) this.n.update(v => v - 1); }
  inc() { if (this.n() < 12) this.n.update(v => v + 1); }

  isSel(id: string) { return this.sel().includes(id); }

  toggle(id: string) {
    this.sel.update(s =>
      s.includes(id) ? s.filter(x => x !== id) : [...s, id]
    );
  }

  toggleAll() {
    this.sel.set(this.isAll() ? [] : this.topics.map(t => t.id));
  }

  start() {
    const ids = this.sel();
    const names = ids.length === 0
      ? 'Случајна'
      : ids.length === this.topics.length
        ? 'Сите теми'
        : ids.map(id => this.topics.find(t => t.id === id)?.name ?? '').join(', ');

    this.svc.startGame({ playerCount: this.n(), mode: this.mode(), topicIds: ids, topicName: names, timerMinutes: this.timerMin() });
    this.router.navigate(['/reveal']);
  }
}
