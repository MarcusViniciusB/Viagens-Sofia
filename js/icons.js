// =====================================================================
// ÍCONES CARTOON SVG DOS DESTINOS
// =====================================================================

const ICON_SVGS = {
    church: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="-11" y="-12" width="22" height="16" rx="2" fill="#FDF6EC"/><polygon points="-13,-12 0,-24 13,-12" fill="#C8643B"/><line x1="0" y1="-24" x2="0" y2="-30" stroke-width="2.2"/><line x1="-3.5" y1="-27.5" x2="3.5" y2="-27.5" stroke-width="2.2"/><path d="M -3.5,4 L -3.5,-3 A 3.5,3.5 0 0 1 3.5,-3 L 3.5,4 Z" fill="#8C5230"/><circle cx="0" cy="-16" r="2.2" fill="#F4B942"/></g>`,
    canyon: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round"><path d="M -14,4 L -11,-18 L -3,-15 L -5,4 Z" fill="#C8643B"/><path d="M 14,4 L 11,-19 L 3,-14 L 5,4 Z" fill="#B55530"/><path d="M -6,4 C -3,-2 3,-2 6,4 Z" fill="#49B6E5"/><ellipse cx="0" cy="4" rx="13" ry="3.5" fill="#6CC4E8"/></g>`,
    mountain: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round"><polygon points="-14,4 -3,-18 8,4" fill="#6D8B74"/><polygon points="-4,4 6,-22 15,4" fill="#54745B"/><polygon points="2,-14 6,-22 10,-14" fill="#FDF6EC"/><polygon points="-10,4 -6,-5 -2,4" fill="#3E8232"/></g>`,
    museum: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round"><rect x="-12" y="-10" width="16" height="14" rx="2" fill="#FDF6EC"/><rect x="-9" y="-6" width="10" height="6" fill="#F4B942"/><circle cx="9" cy="-12" r="7" fill="#6BBF59"/><line x1="9" y1="-5" x2="9" y2="4" stroke-width="2.5"/></g>`,
    city: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round"><path d="M -14,4 C -14,-14 -4,-18 0,-18 C 4,-18 14,-14 14,4 Z" fill="#FDF6EC"/><path d="M -8,4 C -8,-7 -2,-10 0,-10 C 2,-10 8,-7 8,4 Z" fill="#6CC4E8"/><line x1="-15" y1="4" x2="15" y2="4" stroke-width="2.5"/></g>`,
    waterfall: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round"><path d="M -13,4 L -10,-16 L 10,-16 L 13,4 Z" fill="#8C7A6B"/><rect x="-5" y="-16" width="10" height="20" fill="#6CC4E8"/><line x1="-1.5" y1="-13" x2="-1.5" y2="0" stroke="#FFFFFF" stroke-width="1.5"/><line x1="2" y1="-10" x2="2" y2="2" stroke="#FFFFFF" stroke-width="1.5"/><ellipse cx="0" cy="4" rx="11" ry="3.5" fill="#A6E3FA"/></g>`,
    thermal: `<g stroke="#2D241E" stroke-width="2" stroke-linecap="round"><ellipse cx="0" cy="1" rx="13" ry="5.5" fill="#6CC4E8"/><path d="M -6,-7 Q -8,-12 -5,-16" fill="none" stroke="#FDF6EC" stroke-width="2.5"/><path d="M 0,-8 Q -2,-14 1,-18" fill="none" stroke="#FDF6EC" stroke-width="2.5"/><path d="M 6,-7 Q 4,-12 7,-16" fill="none" stroke="#FDF6EC" stroke-width="2.5"/></g>`,
    cheese: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round"><ellipse cx="0" cy="-6" rx="12" ry="6" fill="#F9D976"/><path d="M -12,-6 L -12,2 A 12,6 0 0 0 12,2 L 12,-6" fill="#F4B942"/><circle cx="-4" cy="-1" r="1.8" fill="#C8643B" stroke="none"/><circle cx="4" cy="0" r="1.5" fill="#C8643B" stroke="none"/></g>`,
    cave: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round"><path d="M -14,4 C -14,-14 -7,-20 0,-20 C 7,-20 14,-14 14,4 Z" fill="#8C7A6B"/><path d="M -8,4 C -8,-7 -4,-12 0,-12 C 4,-12 8,-7 8,4 Z" fill="#2D241E"/><polygon points="-4,-11 -2,-5 0,-11" fill="#D4A373" stroke="none"/><polygon points="1,-11 3,-6 5,-11" fill="#D4A373" stroke="none"/></g>`,
    train: `<g stroke="#2D241E" stroke-width="2" stroke-linejoin="round"><rect x="-12" y="-11" width="18" height="11" rx="2" fill="#C8643B"/><rect x="2" y="-16" width="8" height="16" rx="1.5" fill="#F4B942"/><rect x="-9" y="-17" width="4" height="6" fill="#2D241E"/><circle cx="-7" cy="2" r="3.2" fill="#FDF6EC"/><circle cx="5" cy="2" r="3.2" fill="#FDF6EC"/><circle cx="-8" cy="-21" r="2.2" fill="#FFFFFF" stroke="none"/><circle cx="-4" cy="-23" r="2.8" fill="#FFFFFF" stroke="none"/></g>`
};

const ICON_KEYS = Object.keys(ICON_SVGS);

function getIconSvg(key) {
    return ICON_SVGS[key] || ICON_SVGS.mountain;
}
