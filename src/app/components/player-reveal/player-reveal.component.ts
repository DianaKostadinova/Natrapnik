import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-player-reveal',
  standalone: true,
  template: `
    <div class="page">

      <!-- top bar -->
      <div class="topbar">
        <div class="progress-track">
          <div class="progress-fill" [style.width.%]="pct()"></div>
        </div>
        <div class="chips">
          <button class="back-btn" (click)="goBack()" title="Назад">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          </button>
          <span class="chip">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            {{ topicName() }}
          </span>
          <span class="chip">{{ idx()+1 }} / {{ players().length }}</span>
        </div>
      </div>

      <!-- flip stage -->
      <div class="stage">
        <div class="flip-wrap">
          <div class="flip-inner" [class.flipped]="flipped()">

            <!-- FRONT -->
            <div class="flip-face front" (click)="doFlip()">
              <div class="face-eye">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <p class="face-player">ИГРАЧ {{ player()?.id }}</p>
              <p class="face-sub">Допри за да го видиш твојот збор</p>
              <div class="tap-pill">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 11V6a2 2 0 0 0-4 0v0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>
                ДОПРИ
              </div>
            </div>

            <!-- BACK -->
            <div class="flip-face back" [class.imp-back]="isImp() && !player()?.hasDifferentWord">

              <div class="back-badge">ИГРАЧ {{ player()?.id }}</div>

              @if (isImp() && !player()?.hasDifferentWord) {
                <!-- Normal mode imposter: no word, told explicitly -->
                <div class="imp-reveal">
                  <div class="imp-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="18" y1="7" x2="22" y2="7" stroke-width="2.5"/><line x1="20" y1="5" x2="20" y2="9" stroke-width="2.5"/></svg>
                  </div>
                  <p class="imp-lbl">ТИ СИ</p>
                  <p class="imp-word">НАТРАПНИКОТ</p>
                  <p class="imp-hint">Не се издавај</p>
                </div>
              } @else {
                <!-- Everyone else (including similar-word imposter): just show the word -->
                <div class="word-reveal">
                  <div class="word-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  </div>
                  <p class="word-lbl">ТВОЈОТ ЗБОР Е</p>
                  <p class="word-txt">{{ player()?.word }}</p>
                </div>
              }

              <button class="next-btn" (click)="next()">
                @if (isLast()) {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                  ПОЧНИ ИГРА
                } @else {
                  СЛЕДЕН ИГРАЧ
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                }
              </button>
            </div>

          </div><!-- /flip-inner -->
        </div><!-- /flip-wrap -->
      </div>

      <!-- dots -->
      <div class="dots">
        @for (p of players(); track p.id) {
          <div class="dot" [class.done]="p.hasViewed" [class.cur]="p.id === player()?.id"></div>
        }
      </div>

    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* TOP BAR */
    .topbar { flex-shrink: 0; }

    .progress-track {
      height: 4px;
      background: var(--tq-pale);
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--tq-main), var(--tq-dark));
      transition: width 0.5s cubic-bezier(0.4,0,0.2,1);
    }

    .chips {
      display: flex;
      gap: 8px;
      padding: 10px 14px;
    }

    .chip {
      display: flex;
      align-items: center;
      gap: 5px;
      border: 1.5px solid var(--tq-pale);
      background: var(--tq-surface);
      padding: 4px 11px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      color: var(--tq-dark);
      text-transform: uppercase;
    }

    .chip svg { width: 11px; height: 11px; }

    .back-btn {
      width: 34px;
      height: 34px;
      border: 1.5px solid var(--tq-pale);
      background: var(--tq-surface);
      color: var(--tq-dark);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 0.12s, border-color 0.12s;
    }

    .back-btn svg { width: 15px; height: 15px; }
    .back-btn:hover { background: var(--tq-faint); border-color: var(--tq-medium); }

    /* STAGE */
    .stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px 14px;
    }

    /* FLIP CARD */
    .flip-wrap {
      width: 100%;
      max-width: 420px;
      perspective: 1400px;
    }

    .flip-inner {
      position: relative;
      width: 100%;
      height: 460px;
      transform-style: preserve-3d;
      transition: transform 0.58s cubic-bezier(0.45, 0.05, 0.15, 1);
    }

    .flip-inner.flipped { transform: rotateY(180deg); }

    .flip-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 14px;
      padding: 28px 24px;
      background: var(--tq-surface);
      border: 2px solid var(--tq-pale);
      text-align: center;
    }

    /* FRONT */
    .front {
      cursor: pointer;
      border-color: var(--tq-light);
      transition: background 0.15s, border-color 0.15s;
    }

    .front:hover { background: var(--tq-faint); border-color: var(--tq-main); }

    .face-eye {
      width: 80px;
      height: 80px;
      border: 2px solid var(--tq-main);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--tq-main);
      background: var(--tq-faint);
    }

    .face-eye svg { width: 38px; height: 38px; }

    .face-player {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 3px;
      color: var(--tq-dark);
    }

    .face-sub {
      font-size: 13px;
      font-weight: 500;
      color: var(--tq-muted);
      line-height: 1.5;
    }

    .tap-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(135deg, var(--tq-main), var(--tq-deep));
      color: white;
      padding: 11px 28px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 2.5px;
      margin-top: 4px;
    }

    .tap-pill svg { width: 15px; height: 15px; }

    /* BACK shared */
    .back {
      transform: rotateY(180deg);
      border-color: var(--tq-main);
      border-width: 2px;
      justify-content: flex-start;
      padding-top: 24px;
      gap: 10px;
    }

    .imp-back {
      border-color: #B71C1C;
      background: #1E0808;
    }

    .diff-back {
      border-color: #E65100;
      background: #FFF8F0;
    }

    .back-badge {
      background: linear-gradient(135deg, var(--tq-main), var(--tq-deep));
      color: white;
      padding: 5px 18px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      align-self: center;
    }

    .imp-back .back-badge { background: #B71C1C; }
    .diff-back .back-badge { background: #E65100; }

    /* Normal imposter */
    .imp-reveal {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      flex: 1;
      justify-content: center;
    }

    .imp-icon {
      width: 64px;
      height: 64px;
      border: 2px solid #B71C1C;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #B71C1C;
      background: #260A0A;
    }

    .imp-icon svg { width: 30px; height: 30px; }

    .imp-lbl {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 3px;
      color: #B71C1C;
    }

    .imp-word {
      font-size: 34px;
      font-weight: 700;
      letter-spacing: 3px;
      color: #B71C1C;
      line-height: 1;
    }

    .imp-hint {
      font-size: 11px;
      color: var(--tq-muted);
      font-weight: 500;
      margin-top: 2px;
    }

    /* Different-word imposter */
    .diff-banner {
      display: flex;
      align-items: center;
      gap: 8px;
      background: #E65100;
      color: white;
      padding: 10px 14px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      line-height: 1.4;
      align-self: stretch;
      text-align: left;
    }

    .diff-banner svg { width: 18px; height: 18px; flex-shrink: 0; }

    .word-reveal {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      flex: 1;
      justify-content: center;
    }

    .word-icon {
      width: 56px;
      height: 56px;
      border: 2px solid var(--tq-main);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--tq-main);
      background: var(--tq-faint);
    }

    .diff-back .word-icon { border-color: #E65100; color: #E65100; background: #FFF3E0; }

    .word-icon svg { width: 26px; height: 26px; }

    .word-lbl {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2.5px;
      color: var(--tq-medium);
    }

    .diff-back .word-lbl { color: #E65100; }

    .word-txt {
      font-size: 42px;
      font-weight: 700;
      color: var(--tq-text);
      letter-spacing: 2px;
      line-height: 1;
    }

    .diff-txt { color: #E65100; }

    .diff-note {
      font-size: 11px;
      font-weight: 600;
      color: #E65100;
      background: #FFF3E0;
      border: 1.5px solid #FFCC80;
      padding: 5px 12px;
      margin-top: 4px;
      line-height: 1.4;
    }

    /* NEXT BUTTON */
    .next-btn {
      background: linear-gradient(135deg, var(--tq-main), var(--tq-deep));
      color: white;
      border: none;
      padding: 13px 20px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 2.5px;
      cursor: pointer;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: opacity 0.15s, transform 0.1s;
      margin-top: auto;
      flex-shrink: 0;
    }

    .imp-back .next-btn { background: #B71C1C; }
    .diff-back .next-btn { background: #E65100; }

    .next-btn svg { width: 15px; height: 15px; }
    .next-btn:hover { opacity: 0.88; transform: translateY(-1px); }

    /* DOTS */
    .dots {
      display: flex;
      gap: 7px;
      justify-content: center;
      padding: 12px 14px 20px;
      flex-wrap: wrap;
    }

    .dot {
      width: 9px;
      height: 9px;
      background: var(--tq-pale);
      transition: background 0.2s, transform 0.2s;
    }

    .dot.done { background: var(--tq-main); }
    .dot.cur { background: var(--tq-deep); transform: scale(1.6); }
  `]
})
export class PlayerRevealComponent implements OnInit {
  private router = inject(Router);
  private svc = inject(GameService);

  readonly flipped = signal(false);
  private transitioning = false;

  readonly state = this.svc.state;
  readonly players = computed(() => this.state()?.players ?? []);
  readonly idx = computed(() => this.state()?.currentPlayerIndex ?? 0);
  readonly player = this.svc.currentPlayer;
  readonly isLast = computed(() => {
    const s = this.state();
    return s ? s.currentPlayerIndex === s.players.length - 1 : false;
  });
  readonly isImp = computed(() => this.player()?.isImposter ?? false);
  readonly topicName = computed(() => this.state()?.config.topicName ?? '');
  readonly pct = computed(() => {
    const s = this.state();
    if (!s) return 0;
    return (s.players.filter(p => p.hasViewed).length / s.players.length) * 100;
  });

  ngOnInit() { if (!this.state()) this.router.navigate(['/']); }

  goBack() { this.svc.reset(); this.router.navigate(['/']); }

  doFlip() {
    this.svc.markCurrentPlayerViewed();
    this.flipped.set(true);
  }

  next() {
    if (this.transitioning) return;
    this.transitioning = true;

    this.flipped.set(false);

    setTimeout(() => {
      if (this.isLast()) {
        this.svc.startActivePhase();
        this.router.navigate(['/game']);
      } else {
        this.svc.nextPlayer();
      }
      this.transitioning = false;
    }, 290);
  }
}
