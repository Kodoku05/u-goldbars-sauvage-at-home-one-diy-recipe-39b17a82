import { mkdirSync, writeFileSync } from 'node:fs';

// Fixed 60-drop balance: top 14, heart 26, base 20.
const recipe = `SAUVAGE AT HOME — DIY Eau de Parfum (inspired-by recipe)

CONCENTRATE (60 drops, about 3 ml): Mix in an amber bottle, base first. 12 drops ambroxan 10% solution, 8 drops vanilla absolute 10%. Add the heart: 12 drops lavender oil, 10 drops Sichuan pepper tincture (1 tsp crushed peppercorns steeped in 10 ml perfumer's alcohol 48 h, strained), 4 drops star anise oil. Add 14 drops Calabrian bergamot oil last. Cap, swirl, rest the concentrate 48 h in the dark.

DILUTE: Top up with perfumer's alcohol to 20 ml total (about 17 ml) for a 15% EDP. Rest 2 weeks in a cool dark place, shaking daily the first week; filter if cloudy.

SAFETY: Patch-test one diluted drop on the inner elbow, wait 24 h before wearing. Perfumer's alcohol is flammable: no flame or heat nearby, mix with ventilation. Bergamot can sensitise skin in sun, so apply only where covered. Store in amber glass, cool and dark, away from children.`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', recipe, 'utf8');
