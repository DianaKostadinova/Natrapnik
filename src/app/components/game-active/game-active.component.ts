import { Component, inject, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game-active',
  standalone: true,
  template: `
    <div class="page">

      @if (rare() !== 'none' && !done()) {
        <div class="alert">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          ПОСЕБЕН НАСТАН АКТИВЕН
        </div>
      }

      @if (!done()) {

        <div class="top-row">
          <div class="title-grp">
            <button class="back-btn" (click)="goBack()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            </button>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <h1>ДИСКУСИЈА</h1>
          </div>
          <div class="topic-tag">{{ topicName() }}</div>
        </div>

        <!-- Timer -->
        <div class="block">
          <div class="blabel">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            ТАЈМЕР — {{ timerMinutes() }} МИН
          </div>
          <div class="timer" [class.urgent]="secs() <= 30 && secs() > 0">{{ disp() }}</div>
          <div class="t-row">
            @if (!running()) {
              <button class="tbtn pause" (click)="go()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                ПРОДОЛЖИ
              </button>
            } @else {
              <button class="tbtn pause" (click)="stop()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                ПАУЗА
              </button>
            }
            <button class="tbtn reset" (click)="rst()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
              РЕСЕТ
            </button>
          </div>
        </div>

        <!-- Rules -->
        <div class="block">
          <div class="blabel">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6" stroke-width="3" stroke-linecap="round"/><line x1="3" y1="12" x2="3.01" y2="12" stroke-width="3" stroke-linecap="round"/><line x1="3" y1="18" x2="3.01" y2="18" stroke-width="3" stroke-linecap="round"/></svg>
            ПРАВИЛА
          </div>
          <ul class="rules">
            <li>Секој опишува без директно да го кажува зборот</li>
            <li>Дискутирајте и гласајте за Натрапникот</li>
            <li>Натрапникот мора да се маскира меѓу другите</li>
            @if (mode() === 'similar') {
              <li><strong>Сличен збор</strong> — Натрапникот знае дека има различен збор</li>
            }
          </ul>
        </div>

        <button class="reveal-btn" (click)="done.set(true)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          ОТРИЈ НАТРАПНИК
        </button>

      }

      @if (done()) {
        <div class="result">

          @if (rare() === 'all-imposters') {
            <div class="rare-card r-red">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              <span class="rare-t">СИТЕ БИЛЕ НАТРАПНИЦИ</span>
              <span class="rare-s">Никој немал вистинскиот збор</span>
            </div>
          }

          @if (rare() === 'one-real') {
            <div class="rare-card r-purple">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span class="rare-t">САМО ЕДЕН БИЛ ВИСТИНСКИ</span>
              <span class="rare-s">Скоро сите биле натрапници</span>
            </div>
          }

          <div class="word-card">
            <div class="wc-lbl">ВИСТИНСКИОТ ЗБОР</div>
            <div class="wc-word">{{ word() }}</div>
          </div>

          <div class="block">
            <div class="blabel">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
              ИГРАЧИ
            </div>
            @for (p of players(); track p.id) {
              <div class="prow" [class.pimp]="p.isImposter">
                <div class="pleft">
                  <span class="pnum">ИГРАЧ {{ p.id }}</span>
                  <span class="pword">{{ p.word }}</span>
                </div>
                @if (p.isImposter) {
                  <span class="bdg bdg-red">НАТРАПНИК</span>
                } @else {
                  <span class="bdg bdg-tq">ВИСТИНСКИ</span>
                }
              </div>
            }
          </div>

          <button class="back-setup-btn" (click)="goBack()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            ПРОМЕНИ ПОСТАВКИ
          </button>

          <button class="again-btn" (click)="again()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
            ИГРАЈ ПОВТОРНО
          </button>

        </div>
      }

    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .alert {
      display: flex;
      align-items: center;
      gap: 8px;
      background: #B71C1C;
      color: white;
      padding: 11px 14px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
    }

    .alert svg { width: 15px; height: 15px; flex-shrink: 0; }

    .back-btn {
      width: 32px;
      height: 32px;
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

    .back-setup-btn {
      border: 2px solid var(--tq-pale);
      background: var(--tq-surface);
      color: var(--tq-dark);
      padding: 13px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 2px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: background 0.12s, border-color 0.12s;
    }

    .back-setup-btn svg { width: 15px; height: 15px; }
    .back-setup-btn:hover { background: var(--tq-faint); border-color: var(--tq-medium); }

    .top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 4px 0;
      flex-wrap: wrap;
    }

    .title-grp {
      display: flex;
      align-items: center;
      gap: 9px;
      color: var(--tq-text);
      min-width: 0;
    }

    .title-grp svg { width: 20px; height: 20px; flex-shrink: 0; }

    h1 {
      font-size: clamp(18px, 5vw, 26px);
      font-weight: 700;
      letter-spacing: clamp(2px, 1vw, 5px);
      color: var(--tq-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .topic-tag {
      background: linear-gradient(135deg, var(--tq-main), var(--tq-dark));
      color: white;
      padding: 5px 12px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .block {
      background: var(--tq-surface);
      border: 2px solid var(--tq-pale);
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .blabel {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      color: var(--tq-dark);
      text-transform: uppercase;
    }

    .blabel svg { width: 13px; height: 13px; }

    .timer {
      font-size: clamp(56px, 16vw, 80px);
      font-weight: 700;
      letter-spacing: 6px;
      color: var(--tq-text);
      text-align: center;
      line-height: 1;
      transition: color 0.3s;
      padding: 8px 0;
    }

    .timer.urgent { color: #C62828; }

    .t-row { display: flex; gap: 8px; }

    .tbtn {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 13px 14px;
      border: 2px solid var(--tq-main);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1.5px;
      cursor: pointer;
      transition: all 0.12s;
      min-height: 48px;
    }

    .tbtn svg { width: 14px; height: 14px; }

    .tbtn.play { background: linear-gradient(135deg, var(--tq-main), var(--tq-dark)); color: white; }
    .tbtn.play:hover { opacity: 0.85; }

    .tbtn.pause { background: var(--tq-faint); color: var(--tq-main); }
    .tbtn.pause:hover { background: var(--tq-pale); }

    .tbtn.reset { background: var(--tq-surface); border-color: var(--tq-pale); color: var(--tq-muted); }
    .tbtn.reset:hover { border-color: var(--tq-medium); color: var(--tq-medium); }

    .presets { display: flex; gap: 6px; flex-wrap: wrap; }

    .pre {
      border: 1.5px solid var(--tq-pale);
      background: var(--tq-surface);
      color: var(--tq-dark);
      padding: 5px 12px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      cursor: pointer;
      transition: all 0.12s;
    }

    .pre:hover { border-color: var(--tq-main); color: var(--tq-main); background: var(--tq-faint); }

    .rules { padding: 0 0 0 16px; display: flex; flex-direction: column; gap: 8px; }
    .rules li { font-size: 14px; font-weight: 500; color: var(--tq-muted); line-height: 1.6; }

    .reveal-btn {
      background: linear-gradient(135deg, var(--tq-main), var(--tq-deep));
      color: white;
      border: none;
      padding: 20px;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 3px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: opacity 0.15s, transform 0.1s;
      box-shadow: 0 4px 24px rgba(13,201,190,0.35);
      min-height: 58px;
    }

    .reveal-btn svg { width: 18px; height: 18px; }
    .reveal-btn:hover { opacity: 0.88; transform: translateY(-2px); }

    /* RESULT */
    .result { display: flex; flex-direction: column; gap: 12px; animation: fadeUp 0.4s ease; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .rare-card {
      padding: 18px 14px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      color: white;
    }

    .rare-card svg { width: 22px; height: 22px; margin-bottom: 4px; }
    .r-red { background: #B71C1C; }
    .r-purple { background: #4527A0; }
    .rare-t { font-size: 16px; font-weight: 700; letter-spacing: 2px; }
    .rare-s { font-size: 11px; font-weight: 500; opacity: 0.85; }

    .word-card {
      background: var(--tq-surface);
      border: 3px solid var(--tq-main);
      padding: 20px;
      text-align: center;
    }

    .wc-lbl {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 2.5px;
      color: var(--tq-medium);
      margin-bottom: 6px;
    }

    .wc-word {
      font-size: 50px;
      font-weight: 700;
      color: var(--tq-text);
      letter-spacing: 3px;
      line-height: 1;
    }

    .prow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 0;
      border-bottom: 1px solid var(--tq-faint);
    }

    .prow:last-child { border-bottom: none; }
    .pimp { background: #1E0808; margin: 0 -14px; padding: 9px 14px; }

    .pleft { display: flex; flex-direction: column; gap: 2px; }
    .pnum { font-size: 11px; font-weight: 700; letter-spacing: 1.5px; color: var(--tq-deep); }
    .pword { font-size: 13px; font-weight: 500; color: var(--tq-muted); }

    .bdg { padding: 4px 11px; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; }
    .bdg-red { background: #B71C1C; color: white; }
    .bdg-tq { background: var(--tq-main); color: white; }

    .again-btn {
      background: linear-gradient(135deg, var(--tq-main), var(--tq-deep));
      color: white;
      border: none;
      padding: 17px;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 3px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: opacity 0.15s, transform 0.1s;
      margin-bottom: 20px;
      box-shadow: 0 4px 18px rgba(13,217,204,0.28);
    }

    .again-btn svg { width: 15px; height: 15px; }
    .again-btn:hover { opacity: 0.88; transform: translateY(-2px); }
  `]
})
export class GameActiveComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private svc = inject(GameService);

  readonly done = signal(false);
  readonly secs = signal(0);
  readonly running = signal(false);
  private iv: ReturnType<typeof setInterval> | null = null;

  readonly state = this.svc.state;
  readonly players = computed(() => this.state()?.players ?? []);
  readonly word = computed(() => this.state()?.mainWord ?? '');
  readonly rare = computed(() => this.state()?.rareEvent ?? 'none');
  readonly topicName = computed(() => this.state()?.config.topicName ?? '');
  readonly mode = computed(() => this.state()?.config.mode ?? 'normal');
  readonly timerMinutes = computed(() => this.state()?.config.timerMinutes ?? 3);
  readonly disp = computed(() => {
    const s = this.secs();
    return `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;
  });

  ngOnInit() {
    if (!this.state()) { this.router.navigate(['/']); return; }
    this.secs.set(this.timerMinutes() * 60);
    this.go();
  }

  ngOnDestroy() { this.clr(); }

  goBack() { this.svc.reset(); this.router.navigate(['/']); }

  go() {
    this.running.set(true);
    this.iv = setInterval(() => {
      this.secs.update(s => { if (s <= 1) { this.stop(); return 0; } return s-1; });
    }, 1000);
  }

  stop() { this.running.set(false); this.clr(); }
  rst() { this.stop(); this.secs.set(this.timerMinutes() * 60); }
  private clr() { if (this.iv) { clearInterval(this.iv); this.iv = null; } }
  again() { this.svc.playAgain(); this.router.navigate(['/reveal']); }
}
