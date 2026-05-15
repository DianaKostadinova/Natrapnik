import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="decs" aria-hidden="true">

      <!-- Left detective: faces right (glass toward center) -->
      <div class="det lft">
        <svg width="118" viewBox="0 0 135 268" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <!-- Hat crown dome -->
          <path d="M37,68 C36,45 43,23 59,20 C75,23 82,45 81,68 Z"/>
          <!-- Hat band -->
          <rect x="33" y="63" width="51" height="8" rx="1"/>
          <!-- Front peak (right) -->
          <path d="M80,65 C89,59 101,57 106,64 C109,70 100,77 85,73 L80,71 Z"/>
          <!-- Back peak (left) -->
          <path d="M37,65 C28,59 16,57 11,64 C8,70 17,77 32,73 L37,71 Z"/>
          <!-- Head — profile facing right -->
          <path d="M38,70
                   C32,74 29,85 31,99
                   C33,113 45,129 59,133
                   C70,136 81,130 85,119
                   C90,107 86,91 78,80
                   C70,70 55,66 44,68 Z"/>
          <!-- Nose -->
          <path d="M85,101 C92,104 94,114 88,119 L84,115 C88,111 88,105 85,101 Z"/>
          <!-- Pipe stem -->
          <rect x="82" y="119" width="23" height="7" rx="3.5"/>
          <!-- Pipe bowl -->
          <path d="M101,113 C107,113 109,118 107,123 L101,123 Z"/>
          <!-- Neck -->
          <rect x="52" y="132" width="14" height="12"/>
          <!-- Coat body -->
          <path d="M29,142
                   C15,159 9,197 11,268
                   L101,268
                   C103,197 97,159 83,142
                   C75,135 63,132 57,132
                   C51,132 39,135 29,142 Z"/>
          <!-- Left cape flare -->
          <path d="M29,142 C14,160 12,181 17,199 L37,171 Z"/>
          <!-- Right cape flare -->
          <path d="M83,142 C98,160 100,181 95,199 L75,171 Z"/>
          <!-- Arm extending right toward glass -->
          <path d="M80,166
                   C93,156 108,149 117,146
                   C122,144 122,153 118,155
                   C109,158 94,166 85,173 Z"/>
          <!-- Magnifying glass ring (evenodd = hole) -->
          <path fill-rule="evenodd"
                d="M137,141 A17,17 0 1,1 103,141 A17,17 0 1,1 137,141
                   M131,141 A11,11 0 1,0 109,141 A11,11 0 1,0 131,141"/>
          <!-- Handle -->
          <rect x="130" y="152" width="8" height="22" rx="4"
                transform="rotate(43 134 155)"/>
        </svg>
      </div>

      <!-- Right detective: same SVG, CSS-mirrored to face left -->
      <div class="det rgt">
        <svg width="118" viewBox="0 0 135 268" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style="transform:scaleX(-1)">
          <path d="M37,68 C36,45 43,23 59,20 C75,23 82,45 81,68 Z"/>
          <rect x="33" y="63" width="51" height="8" rx="1"/>
          <path d="M80,65 C89,59 101,57 106,64 C109,70 100,77 85,73 L80,71 Z"/>
          <path d="M37,65 C28,59 16,57 11,64 C8,70 17,77 32,73 L37,71 Z"/>
          <path d="M38,70
                   C32,74 29,85 31,99
                   C33,113 45,129 59,133
                   C70,136 81,130 85,119
                   C90,107 86,91 78,80
                   C70,70 55,66 44,68 Z"/>
          <path d="M85,101 C92,104 94,114 88,119 L84,115 C88,111 88,105 85,101 Z"/>
          <rect x="82" y="119" width="23" height="7" rx="3.5"/>
          <path d="M101,113 C107,113 109,118 107,123 L101,123 Z"/>
          <rect x="52" y="132" width="14" height="12"/>
          <path d="M29,142
                   C15,159 9,197 11,268
                   L101,268
                   C103,197 97,159 83,142
                   C75,135 63,132 57,132
                   C51,132 39,135 29,142 Z"/>
          <path d="M29,142 C14,160 12,181 17,199 L37,171 Z"/>
          <path d="M83,142 C98,160 100,181 95,199 L75,171 Z"/>
          <path d="M80,166
                   C93,156 108,149 117,146
                   C122,144 122,153 118,155
                   C109,158 94,166 85,173 Z"/>
          <path fill-rule="evenodd"
                d="M137,141 A17,17 0 1,1 103,141 A17,17 0 1,1 137,141
                   M131,141 A11,11 0 1,0 109,141 A11,11 0 1,0 131,141"/>
          <rect x="130" y="152" width="8" height="22" rx="4"
                transform="rotate(43 134 155)"/>
        </svg>
      </div>

    </div>

    <div class="cnt">
      <router-outlet />
    </div>
  `,
  styles: [`
    :host { display: block; }

    .decs {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }

    .det {
      position: absolute;
      bottom: 0;
      color: var(--tq-main);
      opacity: 0.32;
    }

    .lft {
      left: -18px;
      transform-origin: bottom center;
      animation: detL 9s ease-in-out infinite;
    }

    .rgt {
      right: -18px;
      transform-origin: bottom center;
      animation: detR 9s ease-in-out infinite 3.5s;
    }

    @keyframes detL {
      0%   { transform: translateY(0px)   rotate(0deg);  }
      40%  { transform: translateY(-14px) rotate(1.8deg); }
      55%  { transform: translateY(-18px) rotate(2.2deg); }
      100% { transform: translateY(0px)   rotate(0deg);  }
    }

    @keyframes detR {
      0%   { transform: translateY(0px)   rotate(0deg);   }
      40%  { transform: translateY(-11px) rotate(-1.5deg);}
      55%  { transform: translateY(-16px) rotate(-2deg);  }
      100% { transform: translateY(0px)   rotate(0deg);   }
    }

    .cnt {
      position: relative;
      z-index: 1;
    }
  `]
})
export class App {}
