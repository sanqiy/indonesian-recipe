import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Rendang Daging: West Sumatra's slow-braised beef in spiced coconut milk.
// Written as one line: dish, ingredients with amounts, then clear steps.
const RECIPE =
  "Rendang Daging (West Sumatran slow-braised beef in coconut milk), serves 4; " +
  "500g beef chuck cut into 4cm cubes, 400ml coconut milk, 2 stalks lemongrass bruised, " +
  "3cm galangal sliced, 2 daun salam (Indonesian bay leaves), 3 kaffir lime leaves, " +
  "1 cinnamon stick, 2 tbsp tamarind water, 1 tbsp palm sugar; " +
  "spice paste: 8 shallots, 4 garlic cloves, 5 dried red chillies soaked, 3cm ginger, " +
  "3cm fresh turmeric, 1 tsp coriander, 1/2 tsp cumin; " +
  "blend the paste smooth, fry in 2 tbsp oil over medium heat for 5 minutes until fragrant and darkened; " +
  "add the beef and coat it well, pour in the coconut milk with the lemongrass, galangal, daun salam, " +
  "lime leaves and cinnamon; simmer gently, uncovered, for 2 to 2.5 hours, stirring every 15 minutes, " +
  "until the sauce thickens to a dark oily glaze clinging to meltingly tender beef; " +
  "stir in the tamarind and palm sugar, season with salt, rest 10 minutes; " +
  "serve with steamed rice, the beef glossy and caramelised, its sauce nutty, spicy and deeply savoury.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.length > 1000) {
    throw new Error(`entry is ${text.length} characters, over the 1000 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(RECIPE);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${outPath}`);
