// =====================================================================
// ÍCONES CARTOON SVG DOS DESTINOS (DIORAMA 2.5D + MONUMENTOS MINEIROS)
// =====================================================================

const ICON_SVGS = {
    church: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <rect x="-12" y="-12" width="24" height="16" rx="2" fill="#FDF6EC"/>
        <rect x="-10" y="-20" width="5" height="9" rx="1" fill="#FDF6EC"/>
        <rect x="5" y="-20" width="5" height="9" rx="1" fill="#FDF6EC"/>
        <polygon points="-11,-20 -7.5,-26 -4,-20" fill="#C8643B"/>
        <polygon points="4,-20 7.5,-26 11,-20" fill="#C8643B"/>
        <polygon points="-7,-12 0,-23 7,-12" fill="#C8643B"/>
        <line x1="0" y1="-23" x2="0" y2="-29" stroke-width="2"/>
        <line x1="-3" y1="-26.5" x2="3" y2="-26.5" stroke-width="2"/>
        <path d="M -3.5,4 L -3.5,-3 A 3.5,3.5 0 0 1 3.5,-3 L 3.5,4 Z" fill="#8C5230"/>
        <circle cx="0" cy="-15.5" r="2.1" fill="#F4B942" class="night-glow-fill"/>
        <circle cx="-7.5" cy="-15.5" r="1.3" fill="#F4B942" class="night-glow-fill" stroke="none"/>
        <circle cx="7.5" cy="-15.5" r="1.3" fill="#F4B942" class="night-glow-fill" stroke="none"/>
    </g>`,

    canyon: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <path d="M -14,4 L -11,-18 L -3,-15 L -5,4 Z" fill="#C8643B"/>
        <path d="M 14,4 L 11,-19 L 3,-14 L 5,4 Z" fill="#B55530"/>
        <path d="M -6,4 C -3,-2 3,-2 6,4 Z" fill="#49B6E5"/>
        <ellipse cx="0" cy="4" rx="13" ry="3.5" fill="#6CC4E8"/>
        <path d="M -8,-12 L -5,-12 M 5,-11 L 9,-11" stroke="#F4B942" stroke-width="1.3" stroke-linecap="round"/>
    </g>`,

    mountain: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <polygon points="-14,4 -3,-18 8,4" fill="#6D8B74"/>
        <polygon points="-4,4 6,-22 15,4" fill="#54745B"/>
        <polygon points="2,-14 6,-22 10,-14" fill="#FDF6EC"/>
        <polygon points="-10,4 -6,-5 -2,4" fill="#3E8232"/>
        <circle cx="-11" cy="-2" r="2.5" fill="#6BBF59"/>
    </g>`,

    museum: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <rect x="-13" y="-11" width="18" height="15" rx="2" fill="#FDF6EC"/>
        <polygon points="-14,-11 -4,-19 6,-11" fill="#C8643B"/>
        <rect x="-9" y="-7" width="10" height="6" fill="#F4B942" class="night-glow-fill"/>
        <circle cx="9" cy="-12" r="7" fill="#6BBF59"/>
        <line x1="9" y1="-5" x2="9" y2="4" stroke-width="2.5"/>
    </g>`,

    city: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <path d="M -14,4 C -14,-14 -4,-18 0,-18 C 4,-18 14,-14 14,4 Z" fill="#FDF6EC"/>
        <path d="M -8,4 C -8,-7 -2,-10 0,-10 C 2,-10 8,-7 8,4 Z" fill="#6CC4E8" class="night-glow-fill"/>
        <line x1="-15" y1="4" x2="15" y2="4" stroke-width="2.5"/>
    </g>`,

    waterfall: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <path d="M -13,4 L -10,-16 L 10,-16 L 13,4 Z" fill="#8C7A6B"/>
        <path d="M -12,-14 Q -8,-19 -4,-14" fill="#6BBF59"/>
        <path d="M 4,-14 Q 8,-19 12,-14" fill="#6BBF59"/>
        <rect x="-5" y="-16" width="10" height="20" fill="#6CC4E8"/>
        <line x1="-1.5" y1="-13" x2="-1.5" y2="0" stroke="#FFFFFF" stroke-width="1.5"/>
        <line x1="2" y1="-10" x2="2" y2="2" stroke="#FFFFFF" stroke-width="1.5"/>
        <ellipse cx="0" cy="4" rx="11" ry="3.5" fill="#A6E3FA"/>
    </g>`,

    thermal: `<g stroke="#2D241E" stroke-width="2" stroke-linecap="round">
        <ellipse cx="0" cy="1" rx="13" ry="5.5" fill="#6CC4E8"/>
        <ellipse cx="0" cy="0.5" rx="8.5" ry="3" fill="#A6E3FA" stroke="none"/>
        <path d="M -6,-7 Q -8,-12 -5,-16" fill="none" stroke="#FDF6EC" stroke-width="2.5"/>
        <path d="M 0,-8 Q -2,-14 1,-18" fill="none" stroke="#FDF6EC" stroke-width="2.5"/>
        <path d="M 6,-7 Q 4,-12 7,-16" fill="none" stroke="#FDF6EC" stroke-width="2.5"/>
    </g>`,

    cheese: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <ellipse cx="0" cy="3" rx="14" ry="4" fill="#8C5230"/>
        <ellipse cx="0" cy="-6" rx="11.5" ry="5.5" fill="#F9D976"/>
        <path d="M -11.5,-6 L -11.5,1 A 11.5,5.5 0 0 0 11.5,1 L 11.5,-6" fill="#F4B942"/>
        <circle cx="-4" cy="-1.5" r="1.7" fill="#C8643B" stroke="none"/>
        <circle cx="4" cy="-0.5" r="1.5" fill="#C8643B" stroke="none"/>
        <circle cx="0" cy="-6" r="1.4" fill="#E0A52B" stroke="none"/>
    </g>`,

    cave: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <path d="M -14,4 C -14,-14 -7,-20 0,-20 C 7,-20 14,-14 14,4 Z" fill="#8C7A6B"/>
        <path d="M -8,4 C -8,-7 -4,-12 0,-12 C 4,-12 8,-7 8,4 Z" fill="#2D241E"/>
        <polygon points="-4,-11 -2,-5 0,-11" fill="#D4A373" stroke="none"/>
        <polygon points="1,-11 3,-6 5,-11" fill="#D4A373" stroke="none"/>
        <circle cx="-2.5" cy="-1" r="1.2" fill="#F4B942" class="night-glow-fill" stroke="none"/>
    </g>`,

    train: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <rect x="-12" y="-11" width="18" height="11" rx="2" fill="#C8643B"/>
        <rect x="2" y="-16" width="8" height="16" rx="1.5" fill="#F4B942"/>
        <rect x="4" y="-13" width="4" height="4" fill="#FDF6EC" class="night-glow-fill" stroke-width="1.2"/>
        <rect x="-9" y="-17" width="4" height="6" fill="#2D241E"/>
        <circle cx="-7" cy="2" r="3.2" fill="#FDF6EC"/>
        <circle cx="5" cy="2" r="3.2" fill="#FDF6EC"/>
        <circle cx="-8" cy="-21" r="2.2" fill="#FFFFFF" stroke="none"/>
        <circle cx="-4" cy="-23" r="2.8" fill="#FFFFFF" stroke="none"/>
    </g>`,

    monument: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <rect x="-11" y="0" width="22" height="4" rx="1" fill="#D4A373"/>
        <rect x="-7" y="-4" width="14" height="4" rx="1" fill="#FDF6EC"/>
        <polygon points="-4,-4 -2,-23 0,-27 2,-23 4,-4" fill="#FDF6EC"/>
        <circle cx="0" cy="-12" r="2.2" fill="#F4B942" class="night-glow-fill"/>
        <polygon points="0,-27 -2,-23 2,-23" fill="#F4B942"/>
    </g>`,

    coffee: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <ellipse cx="0" cy="3.5" rx="12" ry="3.2" fill="#D4A373"/>
        <path d="M -8,-8 L 8,-8 L 6,2 C 5,4 -5,4 -6,2 Z" fill="#FDF6EC"/>
        <path d="M 7,-6 C 11,-6 11,0 6.5,0" fill="none" stroke="#2D241E" stroke-width="2"/>
        <ellipse cx="0" cy="-8" rx="7.5" ry="2.3" fill="#6F4E37"/>
        <path d="M -3,-13 Q -5,-17 -2,-20" fill="none" stroke="#FDF6EC" stroke-width="2"/>
        <path d="M 2,-13 Q 0,-17 3,-20" fill="none" stroke="#FDF6EC" stroke-width="2"/>
    </g>`,

    mirante: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round">
        <polygon points="-14,4 0,-18 14,4" fill="#8C7A6B"/>
        <polygon points="-7,-7 0,-18 7,-7" fill="#D4A373"/>
        <rect x="-5" y="-11" width="10" height="7" rx="1" fill="#FDF6EC"/>
        <polygon points="-6,-11 0,-17 6,-11" fill="#C8643B"/>
        <circle cx="0" cy="-7.5" r="1.8" fill="#F4B942" class="night-glow-fill"/>
    </g>`,

    beach: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <circle cx="8" cy="-16" r="4.5" fill="#F4B942" class="night-glow-fill"/>
        <path d="M -13,2 Q -5,-3 3,2 T 14,2 L 14,6 L -13,6 Z" fill="#6CC4E8"/>
        <path d="M -12,-1 Q -6,-4 0,-1" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
        <line x1="-4" y1="2" x2="-4" y2="-13" stroke="#8C5230" stroke-width="2.2"/>
        <path d="M -13,-10 Q -4,-20 5,-10 Z" fill="#E04F3E"/>
        <path d="M -9,-10 Q -4,-18 1,-10 Z" fill="#FDF6EC"/>
    </g>`
};

const ICON_KEYS = Object.keys(ICON_SVGS);

function getIconSvg(key) {
    return ICON_SVGS[key] || ICON_SVGS.mountain;
}
