// Small drawings used on the home page. They are illustrations, so they carry their own colours.
// Each is an inline SVG string; components place them with set:html.

export const valueArt = {
  growth:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><rect x="24" y="98" width="22" height="36" rx="5" fill="#e8a27a"/><rect x="52" y="80" width="22" height="54" rx="5" fill="#e8a27a"/><rect x="80" y="58" width="22" height="76" rx="5" fill="#ae5138"/><rect x="108" y="38" width="22" height="96" rx="5" fill="#54201a"/><path d="M119 6Q121.1 16.9 132 19Q121.1 21.1 119 32Q116.9 21.1 106 19Q116.9 16.9 119 6Z" fill="#9acbff"/></svg>',
  experience:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><rect x="60" y="28" width="78" height="58" rx="16" fill="#e8a27a"/><polygon points="46,116 46,140 70,116" fill="#54201a"/><rect x="22" y="54" width="96" height="66" rx="18" fill="#54201a"/><path d="M70 66Q73.4 83.6 91 87Q73.4 90.4 70 108Q66.6 90.4 49 87Q66.6 83.6 70 66Z" fill="#9acbff"/></svg>',
  efficiency:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="46" fill="none" stroke="#e8a27a" stroke-width="16"/><circle cx="80" cy="80" r="46" fill="none" stroke="#54201a" stroke-width="16" stroke-linecap="round" stroke-dasharray="212 289" transform="rotate(-90 80 80)"/><path d="M80 60Q83.2 76.8 100 80Q83.2 83.2 80 100Q76.8 83.2 60 80Q76.8 76.8 80 60Z" fill="#9acbff"/></svg>',
  finance:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><rect x="26" y="124" width="48" height="12" rx="6" fill="#e8a27a"/><rect x="26" y="108" width="48" height="12" rx="6" fill="#e8a27a"/><rect x="26" y="92" width="48" height="12" rx="6" fill="#e8a27a"/><rect x="86" y="124" width="48" height="12" rx="6" fill="#ae5138"/><rect x="86" y="108" width="48" height="12" rx="6" fill="#ae5138"/><rect x="86" y="92" width="48" height="12" rx="6" fill="#54201a"/><rect x="86" y="76" width="48" height="12" rx="6" fill="#54201a"/><rect x="86" y="60" width="48" height="12" rx="6" fill="#54201a"/><path d="M110 19Q112.2 30.8 124 33Q112.2 35.2 110 47Q107.8 35.2 96 33Q107.8 30.8 110 19Z" fill="#9acbff"/></svg>',
  risk:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><path d="M80 20L126 37V78C126 106 107 127 80 140C53 127 34 106 34 78V37Z" fill="#54201a"/><path d="M80 55Q83.7 74.3 103 78Q83.7 81.7 80 101Q76.3 81.7 57 78Q76.3 74.3 80 55Z" fill="#9acbff"/></svg>',
  speed:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><polyline points="24,48 50,80 24,112" fill="none" stroke="#e8a27a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><polyline points="58,48 84,80 58,112" fill="none" stroke="#ae5138" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><polyline points="92,48 118,80 92,112" fill="none" stroke="#54201a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M141 67Q143.1 77.9 154 80Q143.1 82.1 141 93Q138.9 82.1 128 80Q138.9 77.9 141 67Z" fill="#9acbff"/></svg>',
} as const;

export const offerArt = {
  business:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><line x1="80" y1="40" x2="38" y2="112" stroke="#54201a" stroke-width="5" stroke-linecap="round"/><line x1="80" y1="40" x2="122" y2="112" stroke="#54201a" stroke-width="5" stroke-linecap="round"/><line x1="38" y1="112" x2="122" y2="112" stroke="#54201a" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="40" r="18" fill="#e8a27a"/><circle cx="38" cy="112" r="18" fill="#ae5138"/><circle cx="122" cy="112" r="18" fill="#54201a"/><path d="M80 73Q82.4 85.6 95 88Q82.4 90.4 80 103Q77.6 90.4 65 88Q77.6 85.6 80 73Z" fill="#9acbff"/></svg>',
  product:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><rect x="40" y="18" width="80" height="124" rx="16" fill="#54201a"/><rect x="52" y="36" width="44" height="18" rx="9" fill="#fff0dd"/><rect x="64" y="62" width="44" height="18" rx="9" fill="#e8a27a"/><rect x="52" y="88" width="36" height="18" rx="9" fill="#fff0dd"/><path d="M98 104Q100.1 114.9 111 117Q100.1 119.1 98 130Q95.9 119.1 85 117Q95.9 114.9 98 104Z" fill="#9acbff"/></svg>',
  ai:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="54" fill="none" stroke="#e8a27a" stroke-width="8"/><circle cx="80" cy="26" r="11" fill="#54201a"/><circle cx="126.8" cy="107" r="11" fill="#ae5138"/><circle cx="33.2" cy="107" r="11" fill="#54201a"/><path d="M80 50Q84.8 75.2 110 80Q84.8 84.8 80 110Q75.2 84.8 50 80Q75.2 75.2 80 50Z" fill="#9acbff"/></svg>',
  engineering:
    '<svg viewBox="0 0 160 160" aria-hidden="true"><rect x="26" y="104" width="96" height="28" rx="9" fill="#e8a27a"/><circle cx="44" cy="118" r="5" fill="#fff0dd"/><rect x="26" y="70" width="96" height="28" rx="9" fill="#ae5138"/><circle cx="44" cy="84" r="5" fill="#fff0dd"/><rect x="26" y="36" width="96" height="28" rx="9" fill="#54201a"/><circle cx="44" cy="50" r="5" fill="#fff0dd"/><path d="M134 10Q136.2 21.8 148 24Q136.2 26.2 134 38Q131.8 26.2 120 24Q131.8 21.8 134 10Z" fill="#9acbff"/></svg>',
} as const;

// The rings behind a closed STEAMforge panel.
export const ringsArt =
  '<svg viewBox="0 0 236 250" preserveAspectRatio="xMidYMax slice"><circle cx="118" cy="330" r="106" fill="none" stroke="#d2c5b7" stroke-width="1.25"/><circle cx="118" cy="330" r="140" fill="none" stroke="#d2c5b7" stroke-width="1.25"/><circle cx="118" cy="330" r="174" fill="none" stroke="#d2c5b7" stroke-width="1.25"/><circle cx="118" cy="330" r="208" fill="none" stroke="#d2c5b7" stroke-width="1.25"/><circle cx="118" cy="330" r="242" fill="none" stroke="#d2c5b7" stroke-width="1.25"/><circle cx="118" cy="330" r="276" fill="none" stroke="#d2c5b7" stroke-width="1.25"/></svg>';

// The cycle: four arcs around a centre.
export const cycleArt =
  '<svg viewBox="0 0 240 240" aria-hidden="true"><path d="M68.6 43.7A92 92 0 0 1 158.9 36.6" fill="none" stroke="#54201a" stroke-width="3" stroke-linecap="round"/><polygon points="171.4,43.7 155.9,43.0 161.8,30.3" fill="#54201a"/><circle cx="54.9" cy="54.9" r="7" fill="#54201a"/><path d="M196.3 68.6A92 92 0 0 1 203.4 158.9" fill="none" stroke="#54201a" stroke-width="3" stroke-linecap="round"/><polygon points="196.3,171.4 197.0,155.9 209.7,161.8" fill="#54201a"/><circle cx="185.1" cy="54.9" r="7" fill="#54201a"/><path d="M171.4 196.3A92 92 0 0 1 81.1 203.4" fill="none" stroke="#54201a" stroke-width="3" stroke-linecap="round"/><polygon points="68.6,196.3 84.1,197.0 78.2,209.7" fill="#54201a"/><circle cx="185.1" cy="185.1" r="7" fill="#54201a"/><path d="M43.7 171.4A92 92 0 0 1 36.6 81.1" fill="none" stroke="#54201a" stroke-width="3" stroke-linecap="round"/><polygon points="43.7,68.6 43.0,84.1 30.3,78.2" fill="#54201a"/><circle cx="54.9" cy="185.1" r="7" fill="#54201a"/><path d="M120 49Q121.8 58.2 131 60Q121.8 61.8 120 71Q118.2 61.8 109 60Q118.2 58.2 120 49Z" fill="#9acbff"/></svg>';
