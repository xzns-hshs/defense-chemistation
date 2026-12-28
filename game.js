// Edit the lesson wording here. Each item in "steps" is one screen.
// Chemistry and displayed rounding follow Stoic-handout (1).pdf, page 4.
// The introduction uses the examples on pages 1, 2 and 4.
const basics = { lab: "scale" };
const reaction = {
  heading: "How do you read a reaction?",
  diagram: "sides",
  lines: ["Reactants are what you start with.", "Products are what you make."]
};
const coefficients = {
  heading: "Look at the numbers in front!",
  diagram: "numbers",
  lines: ["These numbers are called coefficients.", "For every 2 mol of Al, you need 6 mol of HCl."]
};
const ratioLab = { lab: "ratio" };
const convertMoles = {
  lines: ["To find moles of HCl, put mol Al on the bottom so it cancels out."],
  given: "0.0693 mol Al", numerator: "6 mol HCl", denominator: "2 mol Al",
  result: "0.208 mol HCl"
};
// Both chapters use the same progress bar and navigation.
const ratioSteps = [
  {
    heading: "Mole Ratios",
    lines: ["You can use the coefficients in a balanced chemical equation to write mole ratios."]
  },
  {
    heading: "What is a mole ratio?",
    lines: ["A mole ratio is a ratio between the number of moles of any 2 substances in a chemical equation."]
  },
  basics, reaction, coefficients, ratioLab,
  { diagram: "question", lines: ["How many moles of HCl react with 2 moles of Al?"] },
  { diagram: "numbers", lines: ["2 mol of Al react with 6 mol of HCl.", "The mole ratio of HCl to Al is 6 to 2."] }
];
const massSteps = [
  {
    heading: "What's molar mass?",
    diagram: "mass",
    lines: ["Molar mass tells you the mass of one mole of a substance.", "One mole of aluminum weighs 26.98 g."]
  },
  { lines: ["You have 1.87 g of Al.", "How many moles of Al is that?"], diagram: "given" },
  {
    lines: ["One mole of Al has a mass of 26.98 g."],
    given: "1.87 g Al", numerator: "1 mol Al", denominator: "26.98 g Al",
    result: "0.0693 mol Al"
  },
  { ...convertMoles, heading: "How much HCl reacts with that Al?" },
  {
    lines: ["How many grams of HCl is that?"],
    given: "0.208 mol HCl", numerator: "36.46 g HCl", denominator: "1 mol HCl",
    result: "7.58 g HCl"
  },
  {
    lines: ["The solution is 28.0% HCl by mass.", "How much solution do you need?"],
    given: "7.58 g HCl", numerator: "100 g solution", denominator: "28 g HCl",
    result: "27.1 g solution"
  },
  {
    lines: ["The density is 1.14 g/mL.", "What volume of solution do you need?"],
    given: "27.1 g solution", numerator: "1 mL", denominator: "1.14 g",
    result: "23.8 mL of solution"
  }
];
const moleToMassSteps = [
  {
    heading: "Mole to Mass",
    lines: ["How many grams of glucose (C₆H₁₂O₆) are produced when 24.0 mol of carbon dioxide reacts in excess water?", "Balanced equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]
  },
  { lab: "mole-mass" },
  {
    heading: "Determine the moles of glucose produced",
    lines: ["The balanced equation gives 1 mol C₆H₁₂O₆ for every 6 mol CO₂."],
    given: "24.0 mol CO₂", numerator: "1 mol C₆H₁₂O₆", denominator: "6 mol CO₂", result: "4.00 mol C₆H₁₂O₆"
  },
  {
    heading: "Convert moles of glucose to grams",
    lines: ["Multiply the number of moles by the molar mass, 180.18 g/mol."],
    given: "4.00 mol C₆H₁₂O₆", numerator: "180.18 g C₆H₁₂O₆", denominator: "1 mol C₆H₁₂O₆", result: "721 g C₆H₁₂O₆"
  },
  {
    heading: "Calculate",
    productCalculation: {
      start: "24.0 mol CO₂",
      factors: [
        ["1 mol C₆H₁₂O₆", "6 mol CO₂"],
        ["180.18 g C₆H₁₂O₆", "1 mol C₆H₁₂O₆"]
      ],
      result: "721 g C₆H₁₂O₆"
    },
    compact: true
  },
  {
    heading: "Example 2: Mole to Mass",
    lines: ["Methane reacts with oxygen to form carbon dioxide and water.", "Balanced equation: CH₄ + 2O₂ → CO₂ + 2H₂O", "How many grams of CO₂ form from 3 mol CH₄?"]
  },
  {
    heading: "Find the moles of CO₂",
    lines: ["The balanced equation gives a 1:1 mole ratio of CH₄ to CO₂."],
    productCalculation: {
      start: "3 mol CH₄",
      factors: [["1 mol CO₂", "1 mol CH₄"]],
      result: "3 mol CO₂"
    },
    compact: true
  },
  {
    heading: "Convert moles of CO₂ to grams",
    lines: ["Molar mass of CO₂: 12.01 + 2(16.00) = 44.01 g/mol."],
    productCalculation: {
      start: "3 mol CO₂",
      factors: [["44.01 g CO₂", "1 mol CO₂"]],
      result: "132 g CO₂"
    },
    compact: true
  }
];
const moleToMoleSteps = [
  {
    heading: "Mole-to-Mole conversions",
    lines: ["When determining the number of moles produced from a reaction, you must first begin with a balanced equation!"]
  },
  {
    heading: "Identify what you know and need to find",
    lines: ["After writing your balanced equation, you then need to identify the substance you know and the one you need to determine."]
  },
  {
    heading: "Use the mole ratio",
    lines: ["Use mole ratios to determine the substance that you need to find."]
  },
  {
    heading: "Start with a balanced equation",
    lines: ["Nitrogen monoxide reacts with oxygen to form nitrogen dioxide.", "2NO(g) + O₂(g) → 2NO₂(g)", "The coefficients give the mole ratios between the substances."]
  },
  { lab: "mole-mole" },
  {
    heading: "Use the coefficients as a conversion factor",
    lines: ["Find the oxygen needed for 500. mol NO."],
    given: "500. mol NO", numerator: "1 mol O₂", denominator: "2 mol NO", result: "250. mol O₂",
    compact: true
  },
  {
    heading: "Example 2: Mole to Mole",
    lines: ["Potassium chlorate decomposes into potassium chloride and oxygen.", "Balanced equation: 2KClO₃ → 2KCl + 3O₂", "How many moles of O₂ form from 4 mol KClO₃?"]
  },
  {
    heading: "Use the mole ratio",
    lines: ["The balanced equation gives a ratio of 2 mol KClO₃ to 3 mol O₂."],
    productCalculation: {
      start: "4 mol KClO₃",
      factors: [["3 mol O₂", "2 mol KClO₃"]],
      result: "6 mol O₂"
    },
    compact: true
  }
];
const massToMassSteps = [
  {
    heading: "Step 1. Write the balanced chemical equation.",
    lines: [
      "Question: What mass of MgO forms when 12.15 g of Mg reacts with excess oxygen?",
      "Balanced equation: 2Mg + O₂ → 2MgO"
    ]
  },
  { lab: "mass-mass" },
  {
    heading: "Step 2. Convert the mass of Mg to moles.",
    given: "12.15 g Mg", numerator: "1 mol Mg", denominator: "24.31 g Mg", result: "0.4998 mol Mg"
  },
  {
    heading: "Step 3. Use the mole ratio to find moles of MgO.",
    given: "0.4998 mol Mg", numerator: "2 mol MgO", denominator: "2 mol Mg", result: "0.4998 mol MgO"
  },
  {
    heading: "Step 4. Convert moles of MgO to grams using molar mass.",
    termHelp: { term: "molar mass", definition: "The mass of one mole of a substance, expressed in grams per mole (g/mol)." },
    given: "0.4998 mol MgO", numerator: "40.31 g MgO", denominator: "1 mol MgO", result: "20.15 g MgO"
  },
  {
    heading: "Step 5. Calculate.",
    productCalculation: {
      start: "12.15 g Mg",
      factors: [
        ["1 mol Mg", "24.31 g Mg"],
        ["2 mol MgO", "2 mol Mg"],
        ["40.31 g MgO", "1 mol MgO"]
      ],
      result: "20.15 g MgO"
    },
    finalAnswer: "Final answer: 20.15 g MgO",
    pageClass: "mass-final",
    compact: true
  },
  {
    heading: "Example 2. Use the same steps with a different reaction.",
    lines: [
      "Question: What mass of H₂ forms when 86.4 g of Zn reacts with excess HCl?",
      "Balanced equation: Zn + 2HCl → ZnCl₂ + H₂",
      "Molar masses: Zn = 65.38 g/mol; H₂ = 2.016 g/mol."
    ]
  },
  {
    heading: "Convert grams of Zn to grams of H₂.",
    productCalculation: {
      start: "86.4 g Zn",
      factors: [
        ["1 mol Zn", "65.38 g Zn"],
        ["1 mol H₂", "1 mol Zn"],
        ["2.016 g H₂", "1 mol H₂"]
      ],
      result: "2.66 g H₂"
    },
    lines: ["The mole ratio is 1 mol H₂ for every 1 mol Zn."],
    finalAnswer: "Final answer: 2.66 g H₂",
    compact: true
  }
];
const topics = {
  ratio: {
    title: "Mole Ratio",
    description: "You can use the coefficients in a balanced chemical equation to write mole ratios.",
    steps: ratioSteps
  },
  "mole-to-mass": {
    title: "Mole to Mass",
    description: "Discover how to convert moles into grams using the molar mass of a substance!",
    steps: moleToMassSteps
  },
  "mole-to-mole": {
    title: "Mole to Mole",
    description: "Learn how to convert moles of one substance into moles of another using the mole ratio from a balanced chemical equation!",
    steps: moleToMoleSteps
  },
  "mass-to-mass": {
    title: "Mass to Mass",
    description: "Master how to convert the mass of one substance into the mass of another using mole ratios and molar masses!",
    steps: massToMassSteps
  }
};

const practiceQuestions = {
  "mole-to-mole": [
    { prompt: "What do the coefficients in a balanced equation represent?", choices: ["Mass in grams", "Relative number of moles", "Molar mass"], answer: 1, explain: "Coefficients show the relative number of moles of each substance." },
    { prompt: "What is a mole ratio?", choices: ["A ratio of moles from a balanced equation", "A ratio of grams to liters", "The number of atoms in one molecule"], answer: 0, explain: "A mole ratio compares amounts in moles using coefficients from a balanced equation." },
    { prompt: "Why must an equation be balanced first?", choices: ["To change the products", "To make the masses of each substance equal", "To get correct mole ratios"], answer: 2, explain: "The coefficients in a balanced equation provide the correct mole ratios." },
    { prompt: "2Na + Cl₂ → 2NaCl. How many moles of NaCl come from 3 moles of Cl₂?", choices: ["6 mol", "3 mol", "1.5 mol"], answer: 0, explain: "The ratio is 2 mol NaCl to 1 mol Cl₂, so 3 mol Cl₂ forms 6 mol NaCl." },
    { prompt: "4Al + 3O₂ → 2Al₂O₃. How many moles of O₂ react with 8 moles of Al?", choices: ["4 mol", "6 mol", "11 mol"], answer: 1, explain: "8 mol Al × (3 mol O₂ ÷ 4 mol Al) = 6 mol O₂." }
  ],
  "mole-to-mass": [
    { prompt: "What is the unit of molar mass?", choices: ["mol/g", "g/L", "g/mol"], answer: 2, explain: "Molar mass is expressed in grams per mole (g/mol)." },
    { prompt: "What are the steps in mole to mass?", choices: ["Use the mole ratio, then multiply by molar mass", "Divide by molar mass, then use the mole ratio", "Add the coefficients, then multiply by 22.4"], answer: 0, explain: "For a reaction, use the mole ratio to get product moles, then multiply by molar mass to get grams." },
    { prompt: "Where do you get the values to compute molar mass?", choices: ["Coefficients", "Periodic table", "Reaction arrow"], answer: 1, explain: "Use the atomic masses from the periodic table and add them according to the formula." },
    { prompt: "2Mg + O₂ → 2MgO. How many grams of MgO come from 5.00 mol Mg?", choices: ["201.6 g", "100.8 g", "403.1 g"], answer: 0, explain: "The mole ratio is 1:1, so 5.00 mol Mg forms 5.00 mol MgO. Then 5.00 mol MgO × 40.31 g/mol = 201.6 g MgO." },
    { prompt: "2KClO₃ → 2KCl + 3O₂. How many grams of O₂ come from 2.00 mol KClO₃?", choices: ["64.0 g", "96.0 g", "48.0 g"], answer: 1, explain: "2.00 mol KClO₃ forms 3.00 mol O₂. Then 3.00 mol O₂ × 32.00 g/mol = 96.0 g O₂." }
  ],
  "mass-to-mass": [
    { prompt: "What is the correct order of steps?", choices: ["Grams → grams → moles", "Moles → grams → moles", "Grams → moles → mole ratio → grams"], answer: 2, explain: "Convert the starting grams to moles, apply the mole ratio, then convert product moles to grams." },
    { prompt: "Why can't you use the mole ratio directly on grams?", choices: ["Substances have different molar masses", "Grams are not a unit of mass", "Mass is not conserved"], answer: 0, explain: "A mole ratio compares moles. Convert grams to moles first because substances have different molar masses." },
    { prompt: "What law explains why total mass stays the same in a reaction?", choices: ["Boyle's law", "Law of conservation of mass", "Charles's law"], answer: 1, explain: "The law of conservation of mass says total mass is conserved in a chemical reaction." },
    { prompt: "2H₂ + O₂ → 2H₂O. How many grams of water come from 8.08 g of H₂?", choices: ["36.0 g", "144 g", "72.2 g"], answer: 2, explain: "8.08 g H₂ ÷ 2.016 g/mol = 4.01 mol H₂. The 2:2 ratio gives 4.01 mol H₂O, or about 72.2 g." },
    { prompt: "Zn + 2HCl → ZnCl₂ + H₂. How many grams of H₂ come from 32.69 g of Zn?", choices: ["1.01 g", "2.02 g", "0.50 g"], answer: 0, explain: "32.69 g Zn is 0.500 mol. The Zn:H₂ ratio is 1:1, giving 0.500 mol H₂ or 1.01 g." }
  ]
};

const practiceMatches = {
  "mole-to-mole": {
    equation: "the given factors",
    molarMasses: [],
    questions: [
      { prompt: "4 × 5/2 =", choices: ["10 mol O₂", "1.6 mol O₂"], answer: 0, explain: "4 × (5 ÷ 2) = 10 mol O₂." },
      { prompt: "10 × 1/2 =", choices: ["20 mol N₂", "5 mol N₂"], answer: 1, explain: "10 × (1 ÷ 2) = 5 mol N₂." },
      { prompt: "3 × 4/1 =", choices: ["0.75 mol H₂O", "12 mol H₂O"], answer: 1, explain: "3 × (4 ÷ 1) = 12 mol H₂O." },
      { prompt: "12 × 2/4 =", choices: ["6 mol Fe₂O₃", "24 mol Fe₂O₃"], answer: 0, explain: "12 × (2 ÷ 4) = 6 mol Fe₂O₃." },
      { prompt: "6 × 1/2 =", choices: ["12 mol O₂", "3 mol O₂"], answer: 1, explain: "6 × (1 ÷ 2) = 3 mol O₂." }
    ]
  },
  "mole-to-mass": {
    equation: "the given factors",
    molarMasses: [],
    questions: [
      { prompt: "2 mol CO₂ × 44.01 =", choices: ["22.0 g CO₂", "88.0 g CO₂"], answer: 1, explain: "2 mol × 44.01 g/mol = 88.02 g, which rounds to 88.0 g CO₂." },
      { prompt: "1 mol CO₂ × 44.01 =", choices: ["44.0 g CO₂", "45.0 g CO₂"], answer: 0, explain: "1 mol × 44.01 g/mol = 44.01 g, which rounds to 44.0 g CO₂." },
      { prompt: "4 mol NaCl × 58.44 =", choices: ["14.6 g NaCl", "234 g NaCl"], answer: 1, explain: "4 mol × 58.44 g/mol = 233.76 g, which rounds to 234 g NaCl." },
      { prompt: "3 mol CaO × 56.08 =", choices: ["168 g CaO", "18.7 g CaO"], answer: 0, explain: "3 mol × 56.08 g/mol = 168.24 g, which rounds to 168 g CaO." },
      { prompt: "0.5 mol MgO × 40.31 =", choices: ["80.6 g MgO", "20.2 g MgO"], answer: 1, explain: "0.5 mol × 40.31 g/mol = 20.155 g, which rounds to 20.2 g MgO." }
    ]
  },
  "mass-to-mass": {
    equation: "the given factors",
    molarMasses: [],
    questions: [
      { prompt: "88 ÷ 44.01 × 1/6 × 180.16 =", choices: ["360 g glucose", "60 g glucose"], answer: 1, explain: "88 ÷ 44.01 × 1/6 × 180.16 = 60.04 g, which rounds to 60 g glucose." },
      { prompt: "22 ÷ 44.01 × 3/1 × 44.01 =", choices: ["66 g CO₂", "7.3 g CO₂"], answer: 0, explain: "22 ÷ 44.01 × 3/1 × 44.01 = 66 g CO₂." },
      { prompt: "6.54 ÷ 65.38 × 1/1 × 2.02 =", choices: ["0.101 g H₂", "0.202 g H₂"], answer: 1, explain: "6.54 ÷ 65.38 × 1/1 × 2.02 = 0.202 g H₂." },
      { prompt: "27 ÷ 26.98 × 3/4 × 32.00 =", choices: ["24 g O₂", "43 g O₂"], answer: 0, explain: "27 ÷ 26.98 × 3/4 × 32.00 = 24.02 g, which rounds to 24 g O₂." },
      { prompt: "65 ÷ 65.01 × 3/2 × 28.02 =", choices: ["19 g N₂", "42 g N₂"], answer: 1, explain: "65 ÷ 65.01 × 3/2 × 28.02 = 42.02 g, which rounds to 42 g N₂." }
    ]
  }
};

const glossaryEntries = [
  { term: "Mole", aliases: ["moles", "mole"], definition: "A counting unit equal to 6.022 × 10²³ particles." },
  { term: "Molar mass", aliases: ["molar mass"], definition: "The mass of 1 mole of a substance, in g/mol." },
  { term: "Coefficient", aliases: ["coefficients", "coefficient"], definition: "The number in front of a formula, showing relative moles." },
  { term: "Balanced equation", aliases: ["balanced equation"], definition: "An equation with the same number of each atom on both sides." },
  { term: "Mole ratio", aliases: ["mole ratios", "mole ratio"], definition: "A comparison of moles of two substances, taken from the coefficients." },
  { term: "Reactants", aliases: ["reactants"], definition: "The starting substances, left of the arrow." },
  { term: "Products", aliases: ["products"], definition: "The substances formed, right of the arrow." },
  { term: "Reaction arrow (→)", aliases: ["→"], definition: "Means ‘produces’ or ‘yields.’" },
  { term: "Periodic table", aliases: ["periodic table"], definition: "A chart of elements that gives their atomic masses." },
  { term: "Stoichiometry", aliases: ["stoichiometry"], definition: "Calculating amounts of reactants and products in a reaction." },
  { term: "Mole to mole", aliases: ["mole-to-mole", "mole to mole"], definition: "Moles of one substance to moles of another." },
  { term: "Mole to mass", aliases: ["mole-to-mass", "mole to mass"], definition: "Moles of one substance to grams of another." },
  { term: "Mass to mass", aliases: ["mass-to-mass", "mass to mass"], definition: "Grams of one substance to grams of another." },
  { term: "Conservation of mass", aliases: ["conservation of mass"], definition: "Mass is neither created nor destroyed in a chemical reaction." },
  { term: "Boyle’s law", aliases: ["Boyle's law", "Boyle’s law"], definition: "At constant temperature, gas pressure goes up as volume goes down." },
  { term: "Charles’s law", aliases: ["Charles's law", "Charles’s law"], definition: "At constant pressure, gas volume goes up as temperature in kelvins goes up." },
  { term: "H₂", aliases: ["H₂"], definition: "Hydrogen gas." },
  { term: "O₂", aliases: ["O₂"], definition: "Oxygen gas." },
  { term: "N₂", aliases: ["N₂"], definition: "Nitrogen gas." },
  { term: "Cl₂", aliases: ["Cl₂"], definition: "Chlorine gas." },
  { term: "NaCl", aliases: ["NaCl"], definition: "Table salt (sodium chloride)." },
  { term: "Al₂O₃", aliases: ["Al₂O₃"], definition: "Aluminum oxide." },
  { term: "MgO", aliases: ["MgO"], definition: "Magnesium oxide." },
  { term: "KClO₃", aliases: ["KClO₃"], definition: "Potassium chlorate." },
  { term: "KCl", aliases: ["KCl"], definition: "Potassium chloride." },
  { term: "HCl", aliases: ["HCl"], definition: "Hydrochloric acid." },
  { term: "ZnCl₂", aliases: ["ZnCl₂"], definition: "Zinc chloride." },
  { term: "H₂O", aliases: ["H₂O"], definition: "Water." },
  { term: "CH₄", aliases: ["CH₄"], definition: "Methane." },
  { term: "CO₂", aliases: ["CO₂"], definition: "Carbon dioxide." },
  { term: "Na", aliases: ["Na"], definition: "Sodium." },
  { term: "Mg", aliases: ["Mg"], definition: "Magnesium." },
  { term: "Al", aliases: ["Al"], definition: "Aluminum." },
  { term: "Zn", aliases: ["Zn"], definition: "Zinc." },
  { term: "K", aliases: ["K"], definition: "Potassium." }
];
for (const entry of glossaryEntries) {
  if (entry.term === "Mole") entry.aliases.push("Mole");
  if (entry.term === "Coefficient") entry.aliases.push("Coefficients", "Coefficient");
  if (entry.term === "Mole ratio") entry.aliases.push("Mole ratio");
  if (entry.term === "Balanced equation") entry.aliases.push("Balanced equation");
  if (entry.term === "Molar mass") entry.aliases.push("Molar Mass", "Molar mass");
}
const glossaryAliasMap = new Map();
for (const entry of glossaryEntries) for (const alias of entry.aliases) glossaryAliasMap.set(alias, entry);
const glossaryPattern = new RegExp([...glossaryAliasMap.keys()]
  .sort((a, b) => b.length - a.length)
  .map(alias => alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  .join("|"), "g");

function appendGlossaryText(container, text, openGlossary) {
  let cursor = 0;
  for (const match of text.matchAll(glossaryPattern)) {
    const word = match[0];
    const index = match.index;
    container.append(document.createTextNode(text.slice(cursor, index)));
    const entry = glossaryAliasMap.get(word);
    const term = document.createElement("button");
    term.type = "button";
    term.className = "glossary-link";
    term.textContent = word;
    term.setAttribute("aria-haspopup", "dialog");
    term.setAttribute("aria-expanded", "false");
    term.onclick = () => openGlossary(entry, term);
    container.append(term);
    cursor = index + word.length;
  }
  container.append(document.createTextNode(text.slice(cursor)));
}

const game = document.querySelector("#game");
const menuArtwork = new Image();
menuArtwork.onerror = () => game.style.setProperty("--menu-art", 'url("menu.png")');
menuArtwork.src = "assets/menu.png";
const menu = document.querySelector("#menu");
const modes = document.querySelector("#modes");
const lesson = document.querySelector("#lesson");
const work = document.querySelector("#work");
const next = document.querySelector("#next");
const previous = document.querySelector("#previous");
const progress = document.querySelector("#progress");
const states = document.querySelector("#states");
// Only hide the parenthesized state labels. Keep formula subscripts and coefficients.
function setStatesHidden(hidden) {
  lesson.classList.toggle("hide-states", hidden);
  states.textContent = hidden ? "Show states" : "Hide states";
}
try {
  setStatesHidden(localStorage.getItem("chemi.hideStates") === "yes");
} catch { setStatesHidden(false); }
states.onclick = () => {
  const hidden = !lesson.classList.contains("hide-states");
  setStatesHidden(hidden);
  try { localStorage.setItem("chemi.hideStates", hidden ? "yes" : "no"); }
  catch { /* The switch still works when browser storage is unavailable. */ }
};
const lockHint = document.querySelector("#lock-hint");
const topicFigure = document.querySelector("#topic-figure");
const puzzleButton = document.querySelector("#puzzle");
const practiceButton = document.querySelector("#practice");
let finished = false;
let mastered = 0;
let interactiveLayoutObserver = null;
let completedTopics = {};
// Progress stays on this device, even when the file is opened offline.
try {
  completedTopics = JSON.parse(localStorage.getItem("chemi.completedTopics") || "{}") || {};
  if (localStorage.getItem("chemi.lessonDone") === "yes") completedTopics.ratio = true;
  const saved = Number(localStorage.getItem("chemi.repairs"));
  if (completedTopics.ratio && Number.isInteger(saved) && saved >= 0 && saved <= 5) mastered = saved;
} catch { /* Storage is optional in private browsers. */ }

function saveProgress() {
  try {
    localStorage.setItem("chemi.completedTopics", JSON.stringify(completedTopics));
    if (completedTopics.ratio) localStorage.setItem("chemi.lessonDone", "yes");
    localStorage.setItem("chemi.repairs", String(mastered));
  } catch { /* The current game still works without storage. */ }
}
// Keep a student's demo choices when they go back one slide.
const samples = {
  Cu: ["63.55", "#ffd592", "#f38a4b", "#aa4026"],
  C: ["12.011", "#a1afcd", "#4a577d", "#24324a"],
  Al: ["26.98", "#ffffff", "#bed9eb", "#6594b3"]
};
let sample = "Cu";
let aluminum = 1;

function setSample(symbol) {
  if (symbol !== "Cu") {
    document.querySelector(".tip").textContent = "Same atom count, different mass!";
  } else {
    document.querySelector(".tip").textContent = "Click to switch samples; check what changes!";
  }
  sample = symbol;
  const [grams, light, mid, dark] = samples[symbol];
  const metal = document.querySelector("#sample");
  metal.style.setProperty("--light", light);
  metal.style.setProperty("--mid", mid);
  metal.style.setProperty("--dark", dark);
  document.querySelector("#weight").textContent = grams + " g";
  document.querySelector("#symbol").textContent = symbol;
  for (const button of work.querySelectorAll("#samples button")) {
    button.setAttribute("aria-pressed", button.textContent === symbol);
  }
}

// The two coefficients from the handout give 6 mol HCl for every 2 mol Al.
function updateRatio() {
  const slider = document.querySelector("#amount");
  aluminum = slider.valueAsNumber;
  const hcl = aluminum * 6 / 2;
  slider.setAttribute("aria-valuetext", aluminum + " mol Al and " + hcl + " mol HCl");
  for (const [id, count, capacity, symbol] of [["al", aluminum, 2, "Al"], ["hcl", hcl, 6, "HCl"]]) {
    document.querySelector("#" + id + "-count").textContent = count + " mol " + symbol;
    const blocks = document.querySelector("#" + id + "-blocks");
    blocks.replaceChildren();
    for (let i = 0; i < capacity; i++) {
      const block = document.createElement("span");
      if (i < count) block.className = "filled";
      blocks.append(block);
    }
  }
}

function openLab(lab) {
  work.append(document.querySelector("#" + lab + "-lab").content.cloneNode(true));
  if (lab === "scale") {
    for (const button of work.querySelectorAll("#samples button")) {
      button.onclick = () => setSample(button.textContent);
    }
    setSample(sample);
  } else if (lab === "ratio") {
    const slider = document.querySelector("#amount");
    slider.value = aluminum;
    slider.oninput = updateRatio;
    updateRatio();
  } else {
    work.classList.add("interactive-conversion-page");
    const root = work.querySelector(".interactive-conversion");
    const slider = root.querySelector("input[type=range]");
    const setValue = (name, value) => {
      for (const output of root.querySelectorAll('[data-value="' + name + '"]')) output.textContent = value;
    };
    const update = () => {
      const amount = Number(slider.value);
      if (lab === "mole-mass") {
        const glucose = amount / 6;
        setValue("start", amount.toFixed(0) + " mol CO₂");
        setValue("middle", glucose.toFixed(2) + " mol C₆H₁₂O₆");
        setValue("result", (glucose * 180.18).toFixed(0) + " g C₆H₁₂O₆");
      } else if (lab === "mole-mole") {
        setValue("start", amount.toFixed(0) + " mol NO");
        setValue("middle", (amount / 2).toFixed(1) + " mol O₂");
        setValue("result", amount.toFixed(0) + " mol NO₂");
      } else {
        const molesMg = amount / 24.31;
        setValue("start", amount.toFixed(2) + " g Mg");
        setValue("middle", molesMg.toFixed(4) + " mol Mg");
        setValue("result", (molesMg * 40.31).toFixed(2) + " g MgO");
      }
    };
    slider.addEventListener("input", update);
    update();
    const positionNavigation = () => {
      const top = work.offsetTop + work.offsetHeight + 18;
      previous.style.top = top + "px";
      next.style.top = top + "px";
      const requiredHeight = top + Math.max(previous.offsetHeight, next.offsetHeight) + 24;
      lesson.style.minHeight = Math.max(lesson.clientHeight, requiredHeight) + "px";
    };
    interactiveLayoutObserver = new ResizeObserver(positionNavigation);
    interactiveLayoutObserver.observe(work);
    requestAnimationFrame(positionNavigation);
  }
}

function renderCalculationChain(config) {
  const chain = document.createElement("div");
  chain.className = "calculation-chain";
  chain.setAttribute("role", "img");
  chain.setAttribute("aria-label", config.start + " times " + config.factors.map(([top, bottom]) => top + " over " + bottom).join(" times ") + " equals " + config.result);
  chain.append(makeChainQuantity(config.start));
  for (const [top, bottom] of config.factors) {
    const multiply = document.createElement("span");
    multiply.className = "chain-operator";
    multiply.textContent = "×";
    const fraction = document.createElement("span");
    fraction.className = "chain-fraction";
    fraction.append(makeChainQuantity(top), makeChainQuantity(bottom));
    chain.append(multiply, fraction);
  }
  const equals = document.createElement("span");
  equals.className = "chain-operator";
  equals.textContent = "=";
  chain.append(equals, makeChainQuantity(config.result, true));
  return chain;
}

function makeChainQuantity(value, result = false) {
  const quantity = document.createElement("span");
  quantity.className = result ? "chain-quantity chain-result" : "chain-quantity";
  quantity.textContent = value;
  return quantity;
}

function renderProductCalculation(config) {
  const math = document.createElement("div");
  math.className = "math product-calculation";
  math.setAttribute("role", "img");
  math.setAttribute("aria-label", config.start + " times " + config.factors.map(([top, bottom]) => top + " divided by " + bottom).join(" times ") + " equals " + config.result);
  math.append(document.createTextNode(config.start));
  for (const [top, bottom] of config.factors) {
    const factor = document.createElement("span");
    factor.className = "fraction product-fraction";
    const numerator = document.createElement("span");
    numerator.textContent = top;
    const denominator = document.createElement("span");
    denominator.textContent = bottom;
    factor.append(numerator, denominator);
    math.append(" × ", factor);
  }
  math.append(" = ", config.result);
  return math;
}

function drawDiagram(type) {
  const diagram = document.createElement("div");
  diagram.className = "diagram " + type;
  if (type === "mass" || type === "given") {
    const known = type === "mass";
    diagram.innerHTML = known
      ? '<b>1 mol Al</b><span>=</span><b>26.98 g Al</b>'
      : '<b>1.87 g Al</b><span class="conversion-arrow" role="img" aria-label="converts to"></span><b>? mol Al</b>';
  } else {
    if (type === "sides") {
      // Start with the shorter reaction from page 2 of the handout.
      diagram.innerHTML = '<div>H<sub>2</sub><span class="state">(g)</span> + Cl<sub>2</sub><span class="state">(g)</span><small>Reactants</small></div>' +
        '<span>→</span><div>2HCl<span class="state">(g)</span><small>Products</small></div>';
    } else {
      diagram.innerHTML = '<div><b>2</b>Al<span class="state">(s)</span> + <b>6</b>HCl<span class="state">(aq)</span></div>' +
        '<span>→</span><div>2AlCl<sub>3</sub><span class="state">(aq)</span> + 3H<sub>2</sub><span class="state">(g)</span></div>';
    }
  }
  work.append(diagram);
}

// Each Canva page is 1366 × 1856. Keep the interactive middle band readable
// on laptops and allow vertical scrolling to the full sky and ground.
function fitPage() {
  const page = game.querySelector("section:not([hidden])");
  // On small screens CSS uses the available space directly, including rotation.
  if (getComputedStyle(game).getPropertyValue("--touch-layout").trim() === "1") {
    for (const section of game.querySelectorAll("section")) section.style.removeProperty("transform");
    game.removeAttribute("style");
    return;
  }
  const height = window.innerHeight;
  const preferred = page === menu
    ? Math.max(0.34, height / 1856, Math.min(0.47, height / 1680))
    : Math.max(height / 1856, Math.min(0.9, height / 850));
  const scale = Math.min(document.documentElement.clientWidth / 1366, preferred);
  page.style.transform = "scale(" + scale + ")";
  game.style.width = Math.round(1366 * scale) + "px";
  game.style.height = Math.round(1856 * scale) + "px";
  game.style.marginTop = Math.max(0, (height - 1856 * scale) / 2) + "px";
  if (page !== menu) window.scrollTo(0, Math.max(0, 980 * scale - height / 2));
}

function showStep(step) {
  work.replaceChildren();
  const labClass = step.lab || "";
  work.className = "panel " + labClass + (step.compact ? " compact" : "") + (step.pageClass ? " " + step.pageClass : "");
  const kicker = document.createElement("div");
  kicker.className = "lesson-kicker";
  kicker.textContent = step.lab ? "INTERACTIVE LAB" : step.productCalculation ? "WORKED CALCULATION" : step.given ? "UNIT CONVERSION" : step.diagram ? "CHEMISTRY FIELD NOTE" : "LESSON NOTE";
  work.append(kicker, randomPageCharacter("Pixel-art scientist visiting this lesson"));
  if (step.lab) return openLab(step.lab);
  if (step.heading) {
    const heading = document.createElement("h3");
    if (step.termHelp) {
      const index = step.heading.toLowerCase().indexOf(step.termHelp.term.toLowerCase());
      const button = document.createElement("button");
      button.type = "button";
      button.className = "term-link";
      button.textContent = step.heading.slice(index, index + step.termHelp.term.length);
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-controls", "molar-mass-definition");

      const popup = document.createElement("div");
      popup.id = "molar-mass-definition";
      popup.className = "term-popover";
      popup.setAttribute("role", "dialog");
      popup.setAttribute("aria-label", "Definition of molar mass");
      popup.hidden = true;
      const definition = document.createElement("p");
      definition.textContent = step.termHelp.definition;
      const close = document.createElement("button");
      close.type = "button";
      close.className = "term-popover-close";
      close.textContent = "×";
      close.setAttribute("aria-label", "Close definition");
      function closePopup() {
        popup.hidden = true;
        button.setAttribute("aria-expanded", "false");
        button.focus();
      }
      button.onclick = () => {
        popup.hidden = !popup.hidden;
        button.setAttribute("aria-expanded", String(!popup.hidden));
        if (!popup.hidden) close.focus();
      };
      close.onclick = closePopup;
      popup.onkeydown = event => {
        if (event.key === "Escape") {
          event.stopPropagation();
          closePopup();
        }
      };
      heading.append(step.heading.slice(0, index), button, step.heading.slice(index + step.termHelp.term.length));
      work.append(heading, popup);
      popup.append(definition, close);
    } else {
      heading.textContent = step.heading;
      work.append(heading);
    }
  }
  if (step.diagram) drawDiagram(step.diagram);
  for (const line of step.lines || []) {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    work.append(paragraph);
  }
  if (step.calculation) work.append(renderCalculationChain(step.calculation));
  if (step.productCalculation) work.append(renderProductCalculation(step.productCalculation));
  if (step.finalAnswer) {
    const result = document.createElement("p");
    result.className = "result final-answer";
    result.textContent = step.finalAnswer;
    work.append(result);
  }
  if (!step.given) return;

  const math = document.createElement("div");
  math.className = "math";
  math.setAttribute("role", "img");
  math.setAttribute("aria-label", step.given + " times " + step.numerator + " divided by " + step.denominator);
  // Cross out only the matching units, never the numbers.
  const unit = step.denominator.split(" ").slice(1).join(" ");
  function quantity(value) {
    const part = document.createElement("span");
    const start = value.indexOf(" " + unit);
    const cancelled = document.createElement("s");
    cancelled.textContent = unit;
    part.append(value.slice(0, start + 1), cancelled, value.slice(start + 1 + unit.length));
    return part;
  }
  const fraction = document.createElement("span");
  fraction.className = "fraction";
  const numerator = document.createElement("span");
  numerator.textContent = step.numerator;
  fraction.append(numerator, quantity(step.denominator));
  math.append(quantity(step.given), " × ", fraction);
  if (!step.result) return work.append(math);
  const answer = document.createElement("p");
  answer.className = "result";
  answer.textContent = "≈ " + step.result;
  work.append(math, answer);
}

// Each repair uses a conversion already shown in the lesson. Only the puzzle
// inserts a mistake. The correct tiles and result always come from the lesson.
const repairs = [
  {
    goal: "Convert 1.87 g Al to mol Al.",
    hint: "1 mol Al weighs 26.98 g.",
    why: "Grams cancel!",
    errors: [["denominator", "26.98 mol Al", "1 g Al"], ["numerator", "1 g Al", "2 mol Al"]]
  },
  {
    goal: "Convert 0.0693 mol Al to mol HCl.",
    hint: "2 mol Al react with 6 mol HCl.",
    why: "mol Al cancels!",
    errors: [["numerator", "2 mol HCl", "6 mol Al"], ["denominator", "6 mol Al", "2 mol HCl"]]
  },
  {
    goal: "Convert 0.208 mol HCl to g HCl.",
    hint: "1 mol HCl weighs 36.46 g.",
    why: "mol HCl cancels!",
    errors: [["given", "0.208 g HCl", "0.0693 mol HCl"], ["numerator", "36.46 mol HCl", "26.98 g HCl"]]
  },
  {
    goal: "Find the mass of the 28.0% solution.",
    hint: "100 g of solution has 28 g HCl.",
    why: "g HCl cancels!",
    errors: [["denominator", "100 g HCl", "28 g solution"], ["given", "7.58 g solution", "7.58 mol HCl"]]
  },
  {
    goal: "Find the volume at 1.14 g/mL.",
    hint: "1 mL of solution weighs 1.14 g.",
    why: "Grams cancel!",
    errors: [["numerator", "1 g", "1.14 mL"], ["denominator", "1.14 mL", "1 g"]]
  }
];
const conversions = massSteps.filter(step => step.given);
let replay = false;
let round = 0;

function showPuzzle(topic, retry = false) {
  const total = repairs.length;
  const done = round === total;
  document.querySelector("#topic-title").textContent = "Puzzle";
  progress.textContent = Math.min(round + 1, total) + " / " + total;
  progress.style.setProperty("--done", (100 * Math.min(round + 1, total) / total) + "%");
  previous.textContent = "BACK";
  previous.href = topic;
  states.hidden = true;
  next.hidden = true;
  next.onclick = null;
  next.href = topic + "/puzzle";
  work.replaceChildren();
  work.className = "panel repair";
  work.append(randomPageCharacter("Pixel-art scientist cheering you on"));
  const heading = document.createElement("h3");
  heading.tabIndex = -1;
  const goal = document.createElement("p");
  work.append(heading, goal);

  function revealNext(label, action) {
    next.hidden = false;
    next.textContent = label;
    next.onclick = event => {
      event.preventDefault();
      action();
    };
  }
  if (done) {
    heading.textContent = "Puzzle complete!";
    goal.textContent = "You fixed all 5 conversions!";
    const result = document.createElement("p");
    result.className = "result";
    result.textContent = "1.87 g Al → 23.8 mL of solution";
    work.append(result);
    revealNext("REPLAY", () => {
      replay = true;
      round = 0;
      showPuzzle(topic);
    });
    heading.focus({preventScroll:true});
    return;
  }

  const puzzle = repairs[round];
  const answer = conversions[round];
  const [wrong, mistake, distractor] = puzzle.errors[Number(retry !== replay)];
  let helped = false;
  heading.textContent = "Find the error!";
  goal.textContent = puzzle.goal;
  const board = document.createElement("div");
  board.className = "repair-board";
  const message = document.createElement("p");
  message.className = "repair-note";
  message.textContent = "Tap the tile that needs fixing.";
  const choices = document.createElement("div");
  choices.className = "repair-choices";
  const tiles = {};
  const labels = {given: "Given", numerator: "Numerator", denominator: "Denominator"};
  for (const key of Object.keys(labels)) {
    const tile = document.createElement("button");
    tile.className = key;
    tile.textContent = key === wrong ? mistake : answer[key];
    tile.setAttribute("aria-label", labels[key] + ", " + tile.textContent);
    tile.onclick = () => {
      if (key !== wrong) {
        helped = true;
        tile.dataset.cue = "retry";
        message.textContent = "That tile fits. " + puzzle.hint;
        return;
      }
      tile.dataset.cue = "found";
      for (const t of Object.values(tiles)) t.disabled = true;
      tile.textContent = "?";
      tile.setAttribute("aria-label", labels[key] + ", missing");
      tile.classList.add("missing");
      heading.textContent = "What goes here?";
      message.textContent = "";
      const options = [answer[key], distractor];
      if (Math.random() < 0.5) options.reverse();
      for (const option of options) {
        const pick = document.createElement("button");
        pick.textContent = option;
        pick.onclick = () => {
          if (option !== answer[key]) {
            helped = true;
            pick.dataset.cue = "retry";
            message.textContent = puzzle.hint;
            return;
          }
          pick.dataset.cue = "fixed";
          choices.replaceChildren();
          tile.className = key + " fixed";
          tile.textContent = option;
          tile.setAttribute("aria-label", labels[key] + ", " + option);
          heading.textContent = "You got it!";
          message.textContent = puzzle.why + " You get " + answer.result + ".";
          if (helped) {
            message.textContent += " Try it without a hint!";
            revealNext("RETRY", () => showPuzzle(topic, !retry));
          } else {
            mastered = Math.max(mastered, round + 1);
            saveProgress();
            revealNext("NEXT", () => { round++; showPuzzle(topic); });
          }
          next.focus({preventScroll:true});
        };
        choices.append(pick);
      }
      choices.firstChild.focus({preventScroll:true});
    };
    tiles[key] = tile;
    board.append(tile);
  }
  work.append(board, choices, message);
  heading.focus({preventScroll:true});
}

let practiceIndex = 0;
let practiceScore = 0;
let matchingResizeObserver = null;
let practicePart2Question = 0;
let practicePart2Answers = [];
let practicePart2Review = false;
let practicePart1Selected = null;
let practiceStateLoadedFor = null;

function observePracticePanel() {
  matchingResizeObserver?.disconnect();
  const updateNavigation = () => {
    const top = work.offsetTop + work.offsetHeight + 18;
    previous.style.top = top + "px";
    next.style.top = top + "px";
    const requiredHeight = top + Math.max(previous.offsetHeight, next.offsetHeight) + 24;
    lesson.style.minHeight = Math.max(lesson.clientHeight, requiredHeight) + "px";
  };
  matchingResizeObserver = new ResizeObserver(updateNavigation);
  matchingResizeObserver.observe(work);
  requestAnimationFrame(updateNavigation);
}

function addPracticeGrassCharacter(alt) {
  lesson.querySelectorAll(".practice-grass-character").forEach(image => image.remove());
  const image = randomPageCharacter(alt);
  image.classList.add("practice-grass-character");
  lesson.append(image);
}

function practiceStateKey(topicKey) {
  return "chemi.practice.active." + topicKey;
}

function savePracticeState(topicKey) {
  try {
    sessionStorage.setItem(practiceStateKey(topicKey), JSON.stringify({
      index: practiceIndex,
      score: practiceScore,
      part2Question: practicePart2Question,
      part2Answers: practicePart2Answers,
      part2Review: practicePart2Review,
      part1Selected: practicePart1Selected
    }));
  } catch { /* Practice still works if session storage is unavailable. */ }
}

function restorePracticeState(topicKey) {
  if (practiceStateLoadedFor === topicKey) return;
  practiceStateLoadedFor = topicKey;
  try {
    const saved = JSON.parse(sessionStorage.getItem(practiceStateKey(topicKey)) || "null");
    if (!saved || !Number.isInteger(saved.index) || saved.index < 0 || saved.index > 10) return;
    practiceIndex = saved.index;
    practiceScore = Number.isInteger(saved.score) ? Math.max(0, Math.min(10, saved.score)) : 0;
    practicePart2Question = Number.isInteger(saved.part2Question) ? Math.max(0, Math.min(4, saved.part2Question)) : 0;
    practicePart2Answers = Array.isArray(saved.part2Answers) ? saved.part2Answers.slice(0, 5) : [];
    while (practicePart2Answers.length < 5) practicePart2Answers.push(null);
    practicePart2Review = Boolean(saved.part2Review);
    practicePart1Selected = Number.isInteger(saved.part1Selected) ? saved.part1Selected : null;
  } catch { /* Start a fresh practice run if saved data is unavailable or invalid. */ }
}

function resetPracticeState(topicKey) {
  practiceIndex = 0;
  practiceScore = 0;
  practicePart2Question = 0;
  practicePart2Answers = [];
  practicePart2Review = false;
  practicePart1Selected = null;
  practiceStateLoadedFor = topicKey;
  try { sessionStorage.removeItem(practiceStateKey(topicKey)); }
  catch { /* A fresh run still starts when storage is unavailable. */ }
}

function showPractice(topic, topicKey) {
  const questions = practiceQuestions[topicKey] || [];
  const total = 10;
  const done = practiceIndex >= total;
  if (practiceIndex === 5) {
    return practicePart2Review
      ? showMatchingResults(topic, topicKey, practiceMatches[topicKey].questions, practicePart2Answers)
      : showMatchingPractice(topic, topicKey);
  }
  progress.hidden = false;
  document.querySelector("#topic-title").textContent = "Practice Mode";
  progress.textContent = done ? total + " / " + total : (practiceIndex + 1) + " / " + total;
  progress.style.setProperty("--done", (100 * (done ? total : practiceIndex + 1) / total) + "%");
  previous.textContent = "BACK";
  previous.href = topic;
  previous.hidden = done || practiceIndex !== 0 || practicePart1Selected !== null;
  states.hidden = true;
  next.hidden = true;
  next.onclick = null;
  next.classList.remove("practice-see-results");
  matchingResizeObserver?.disconnect();
  matchingResizeObserver = null;
  work.replaceChildren();
  work.className = "panel practice-quiz";
  addPracticeGrassCharacter("Pixel-art scientist cheering you on");

  const popup = document.createElement("div");
  popup.className = "practice-glossary-popover";
  popup.setAttribute("role", "dialog");
  popup.setAttribute("aria-label", "Key term definition");
  popup.hidden = true;
  const popupTerm = document.createElement("strong");
  const popupDefinition = document.createElement("p");
  const closePopup = document.createElement("button");
  closePopup.type = "button";
  closePopup.className = "practice-glossary-close";
  closePopup.textContent = "×";
  closePopup.setAttribute("aria-label", "Close definition");
  popup.append(popupTerm, popupDefinition, closePopup);
  let lastTrigger = null;
  function hidePopup() {
    popup.hidden = true;
    if (lastTrigger) lastTrigger.setAttribute("aria-expanded", "false");
    lastTrigger?.focus();
  }
  function openGlossary(entry, trigger) {
    if (lastTrigger) lastTrigger.setAttribute("aria-expanded", "false");
    lastTrigger = trigger;
    popupTerm.textContent = entry.term;
    popupDefinition.textContent = entry.definition;
    popup.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    closePopup.focus({preventScroll:true});
  }
  closePopup.onclick = hidePopup;
  popup.onkeydown = event => {
    if (event.key === "Escape") {
      event.stopPropagation();
      hidePopup();
    }
  };

  const heading = document.createElement("h3");
  heading.tabIndex = -1;
  const questionBox = document.createElement("div");
  questionBox.className = "practice-question-box";
  const practiceKicker = document.createElement("span");
  practiceKicker.className = "practice-kicker";
  practiceKicker.textContent = done ? "LAB CHECK COMPLETE" : "QUICK CHECK · PICK YOUR ANSWER";
  questionBox.append(practiceKicker);
  questionBox.append(heading);
  const message = document.createElement("p");
  message.className = "practice-feedback";
  message.tabIndex = -1;
  message.setAttribute("aria-live", "polite");
  work.append(popup, questionBox);

  if (done) {
    questionBox.classList.add("practice-results-box");
    heading.textContent = "Practice complete!";
    let best = practiceScore;
    try {
      const key = "chemi.practice." + topicKey;
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (Number.isInteger(saved?.best)) best = Math.max(best, saved.best);
      localStorage.setItem(key, JSON.stringify({last: practiceScore, best, total}));
    } catch { /* The score still appears when browser storage is unavailable. */ }
    const didNotPass = practiceScore < 4;
    const resultLayout = document.createElement("div");
    resultLayout.className = "practice-results-layout";
    resultLayout.append(makePracticeResultArt(didNotPass, () => {
      resetPracticeState(topicKey);
      savePracticeState(topicKey);
      showPractice(topic, topicKey);
    }));
    const resultSummary = document.createElement("p");
    resultSummary.className = "practice-results-summary";
    resultSummary.textContent = "Your score: " + practiceScore + "/" + total + "\nBest score: " + best + "/" + total;
    resultLayout.append(resultSummary);
    questionBox.append(resultLayout);
    if (!didNotPass) {
      const home = document.createElement("a");
      home.className = "practice-home-button";
      home.href = "#";
      home.textContent = "Return to homepage";
      questionBox.append(home);
    }
    observePracticePanel();
    heading.focus({preventScroll:true});
    return;
  }

  const item = questions[practiceIndex];
  heading.textContent = "Part 1 · " + (practiceIndex + 1) + " of 10";
  const prompt = document.createElement("p");
  prompt.className = "practice-prompt";
  appendGlossaryText(prompt, item.prompt, openGlossary);
  const choices = document.createElement("div");
  choices.className = "practice-choices" + (item.choices.length === 3 ? " has-three-choices" : "");
  const letters = ["A", "B", "C"];
  function revealPart1Answer(index, recordAnswer) {
    if (recordAnswer) {
      if (practicePart1Selected !== null) return;
      practicePart1Selected = index;
      if (index === item.answer) practiceScore++;
      if (index === item.answer) choices.children[index].dataset.cue = "correct";
      savePracticeState(topicKey);
    }
    for (const option of choices.querySelectorAll("button")) option.disabled = true;
    const correct = index === item.answer;
    previous.hidden = true;
    if (correct) {
      choices.children[index].classList.add("correct");
      appendGlossaryText(message, "Correct! " + item.explain, openGlossary);
    } else {
      choices.children[index].classList.add("incorrect");
      choices.children[item.answer].classList.add("correct");
      appendGlossaryText(message, "The correct answer is " + letters[item.answer] + ". " + item.explain, openGlossary);
    }
    next.hidden = false;
    next.textContent = "NEXT";
    next.classList.remove("practice-see-results");
    next.href = topic + "/practice";
    next.onclick = event => {
      event.preventDefault();
      practiceIndex++;
      practicePart1Selected = null;
      if (practiceIndex === 5) {
        practicePart2Question = 0;
        practicePart2Answers = Array(practiceMatches[topicKey].questions.length).fill(null);
      }
      savePracticeState(topicKey);
      showPractice(topic, topicKey);
    };
    message.focus({preventScroll:true});
    message.scrollIntoView({behavior:"smooth", block:"nearest", inline:"nearest"});
  }
  for (let index = 0; index < item.choices.length; index++) {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.className = "practice-option";
    choice.textContent = letters[index] + ". " + item.choices[index];
    choice.onclick = () => revealPart1Answer(index, true);
    choices.append(choice);
  }
  questionBox.append(prompt, choices, message);
  observePracticePanel();
  if (practicePart1Selected !== null) revealPart1Answer(practicePart1Selected, false);
  heading.focus({preventScroll:true});
}

function showMatchingPractice(topic, topicKey) {
  const part = practiceMatches[topicKey];
  const questions = part.questions;
  document.querySelector("#topic-title").textContent = "Practice Mode";
  progress.hidden = false;
  const questionIndex = practicePart2Question;
  progress.textContent = (questionIndex + 6) + " / 10";
  progress.style.setProperty("--done", (100 * (questionIndex + 6) / 10) + "%");
  const item = questions[questionIndex];
  previous.hidden = true;
  states.hidden = true;
  next.hidden = true;
  next.onclick = null;
  next.classList.remove("practice-see-results");
  work.replaceChildren();
  work.className = "panel practice-quiz";
  addPracticeGrassCharacter("Pixel-art scientist helping with practice");

  const box = document.createElement("div");
  box.className = "practice-question-box practice-matching-box part2-page";
  const heading = document.createElement("h3");
  heading.className = "part2-section-label";
  heading.tabIndex = -1;
  heading.textContent = "Part 2";
  const equation = document.createElement("p");
  equation.className = "part2-equation";
  const equationLine = document.createElement("span");
  equationLine.className = "part2-equation-line";
  const useLabel = document.createElement("b");
  useLabel.textContent = "Use:";
  const formula = document.createElement("strong");
  formula.textContent = part.equation;
  const molarMasses = document.createElement("span");
  molarMasses.className = "part2-molar-masses";
  molarMasses.textContent = part.molarMasses.join(", ");
  equationLine.append(useLabel, formula);
  equation.append(equationLine);
  if (part.molarMasses.length) equation.append(molarMasses);
  const directions = document.createElement("p");
  directions.className = "part2-directions";
  directions.textContent = "Choose A or B. If your answer is incorrect, the correct answer will appear.";
  const prompt = document.createElement("p");
  prompt.className = "part2-current-question";
  prompt.textContent = (questionIndex + 1) + ". " + item.prompt;
  const choices = document.createElement("div");
  choices.className = "part2-choice-grid";
  const feedback = document.createElement("p");
  feedback.className = "part2-feedback";
  feedback.setAttribute("aria-live", "polite");
  feedback.hidden = true;

  function revealPart2Answer(choiceIndex, recordAnswer) {
    if (recordAnswer) {
      if (practicePart2Answers[questionIndex] !== null) return;
      practicePart2Answers[questionIndex] = choiceIndex;
      if (choiceIndex === item.answer) choices.children[choiceIndex].dataset.cue = "correct";
      savePracticeState(topicKey);
    }
    for (let optionIndex = 0; optionIndex < choices.children.length; optionIndex++) {
      const option = choices.children[optionIndex];
      option.disabled = true;
      if (optionIndex === item.answer) option.classList.add("correct");
      if (optionIndex === choiceIndex && choiceIndex !== item.answer) option.classList.add("incorrect");
    }
    const correct = choiceIndex === item.answer;
    feedback.className = "part2-feedback " + (correct ? "is-correct" : "is-incorrect");
    feedback.textContent = correct
      ? "Correct!\nSolution: " + item.explain
      : "Incorrect. Correct answer: " + String.fromCharCode(65 + item.answer) + ". " + item.choices[item.answer] +
        "\nSolution: " + item.explain;
    feedback.hidden = false;
    feedback.scrollIntoView({behavior:"smooth", block:"nearest", inline:"nearest"});
    next.hidden = false;
    next.textContent = questionIndex === questions.length - 1 ? "SEE RESULTS" : "NEXT";
    next.classList.toggle("practice-see-results", questionIndex === questions.length - 1);
    next.href = topic + "/practice";
    next.onclick = event => {
      event.preventDefault();
      if (questionIndex < questions.length - 1) {
        practicePart2Question++;
        savePracticeState(topicKey);
        showMatchingPractice(topic, topicKey);
        return;
      }
      practiceScore += questions.reduce((score, question, index) => score + Number(practicePart2Answers[index] === question.answer), 0);
      practicePart2Review = true;
      savePracticeState(topicKey);
      showMatchingResults(topic, topicKey, questions, practicePart2Answers.slice());
    };
  }

  item.choices.forEach((answer, choiceIndex) => {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.className = "practice-option part2-option";
    choice.textContent = String.fromCharCode(65 + choiceIndex) + ". " + answer;
    choice.onclick = () => revealPart2Answer(choiceIndex, true);
    choices.append(choice);
  });

  box.append(heading, equation, directions, prompt, choices, feedback);
  work.append(box);
  observePracticePanel();
  if (practicePart2Answers[questionIndex] !== null) revealPart2Answer(practicePart2Answers[questionIndex], false);
  heading.focus({preventScroll:true});
}

function showMatchingResults(topic, topicKey, questions, selected) {
  document.querySelector("#topic-title").textContent = "Practice Mode";
  progress.hidden = false;
  progress.textContent = "10 / 10";
  progress.style.setProperty("--done", "100%");
  previous.hidden = true;
  states.hidden = true;
  next.hidden = false;
  next.textContent = "NEXT";
  next.classList.remove("practice-see-results");
  next.href = topic + "/practice";
  next.onclick = event => {
    event.preventDefault();
    practiceIndex = 10;
    practicePart2Review = false;
    savePracticeState(topicKey);
    showPractice(topic, topicKey);
  };
  matchingResizeObserver?.disconnect();
  matchingResizeObserver = null;
  work.replaceChildren();
  work.className = "panel practice-quiz";
  addPracticeGrassCharacter("Pixel-art scientist reviewing practice");

  const box = document.createElement("div");
  box.className = "practice-question-box practice-comparison-box part2-page";
  const heading = document.createElement("h3");
  heading.className = "part2-section-label";
  heading.textContent = "Part 2";
  const equation = document.createElement("p");
  equation.className = "part2-equation";
  const equationLine = document.createElement("span");
  equationLine.className = "part2-equation-line";
  const useLabel = document.createElement("b");
  useLabel.textContent = "Use:";
  const formula = document.createElement("strong");
  formula.textContent = practiceMatches[topicKey].equation;
  const molarMasses = document.createElement("span");
  molarMasses.className = "part2-molar-masses";
  molarMasses.textContent = practiceMatches[topicKey].molarMasses.join(", ");
  equationLine.append(useLabel, formula);
  equation.append(equationLine);
  if (practiceMatches[topicKey].molarMasses.length) equation.append(molarMasses);
  const intro = document.createElement("p");
  intro.className = "matching-instruction";
  intro.textContent = "Your answers compared with the correct answers.";
  const list = document.createElement("div");
  list.className = "comparison-list";

  questions.forEach((question, index) => {
    const userAnswer = question.choices[selected[index]];
    const correctAnswerValue = question.choices[question.answer];
    const correct = selected[index] === question.answer;
    const row = document.createElement("div");
    row.className = "comparison-row" + (correct ? " is-correct" : " is-incorrect");
    const problem = document.createElement("p");
    problem.className = "comparison-problem";
    problem.textContent = question.prompt;
    const yourAnswer = document.createElement("p");
    yourAnswer.textContent = "Your answer: " + String.fromCharCode(65 + selected[index]) + ". " + userAnswer;
    const correctAnswer = document.createElement("p");
    correctAnswer.textContent = "Correct answer: " + String.fromCharCode(65 + question.answer) + ". " + correctAnswerValue;
    row.append(problem, yourAnswer, correctAnswer);
    list.append(row);
  });

  box.append(heading, equation, intro, list);
  work.append(box);
  observePracticePanel();
  heading.focus({preventScroll:true});
}

function makePracticeResultArt(showRetry, retry) {
  const wrapper = document.createElement("div");
  wrapper.className = "practice-result-art";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 22 22");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", showRetry ? "Frowning pixel smiley face" : "Smiling pixel smiley face");
  svg.setAttribute("shape-rendering", "crispEdges");
  function shape(name, attrs) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    svg.append(element);
  }
  const pixel = (x, y, color) => shape("rect", {x, y, width: 1, height: 1, fill: color});
  // Build a large round face from square pixels, with layered irises and glints.
  for (let y = 1; y <= 20; y++) for (let x = 1; x <= 20; x++) {
    const distance = Math.hypot(x - 10.5, y - 10.5);
    if (distance <= 9.5) pixel(x, y, distance > 8.5 ? "#102878" : "#ffdf70");
  }
  for (const [x, y] of [[4, 4], [5, 3], [6, 3], [7, 4], [8, 3]]) pixel(x, y, "#fff2a6");
  for (const [x, y] of [[4, 14], [5, 15], [16, 15], [17, 14]]) pixel(x, y, "#f6a34a");
  for (const x of [6, 7, 8, 13, 14, 15]) pixel(x, 6, "#102878");
  for (const x of [6, 13]) for (let y = 7; y <= 9; y++) pixel(x, y, "#fff");
  for (const x of [7, 14]) for (let y = 7; y <= 9; y++) pixel(x, y, "#fff");
  for (const x of [8, 15]) for (let y = 7; y <= 9; y++) pixel(x, y, "#fff");
  pixel(7, 8, "#43a7eb"); pixel(7, 9, "#43a7eb");
  pixel(14, 8, "#43a7eb"); pixel(14, 9, "#43a7eb");
  pixel(8, 8, "#102878"); pixel(8, 9, "#102878");
  pixel(15, 8, "#102878"); pixel(15, 9, "#102878");
  pixel(7, 7, "#fff"); pixel(14, 7, "#fff");
  const mouth = showRetry
    ? [[6, 16], [7, 15], [8, 14], [9, 14], [10, 14], [11, 14], [12, 14], [13, 15], [14, 16]]
    : [[6, 14], [7, 15], [8, 16], [9, 16], [10, 16], [11, 16], [12, 16], [13, 15], [14, 14]];
  for (const [x, y] of mouth) { pixel(x, y, "#102878"); pixel(x, y + 1, "#102878"); }
  wrapper.append(svg);
  if (showRetry) {
    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className = "practice-retry-bubble";
    retryButton.textContent = "Try again?";
    retryButton.setAttribute("aria-label", "Try again? Restart this practice set");
    retryButton.onclick = retry;
    wrapper.append(retryButton);
    const yesButton = document.createElement("button");
    yesButton.type = "button";
    yesButton.className = "practice-retry-yes";
    yesButton.textContent = "YES";
    yesButton.setAttribute("aria-label", "Yes, try this practice again");
    yesButton.onclick = retry;
    wrapper.append(yesButton);
  }
  return wrapper;
}

const characterAssets = Array.from({length: 6}, (_, index) => `assets/characters/character-${index + 1}.png`);
function randomCharacter(className, alt) {
  const image = document.createElement("img");
  image.className = className;
  const assetPath = characterAssets[Math.floor(Math.random() * characterAssets.length)];
  image.src = assetPath;
  image.onerror = () => {
    image.onerror = null;
    image.src = assetPath.replace("assets/characters/", "");
  };
  image.alt = alt;
  image.draggable = false;
  return image;
}
let lastCharacterPlacement = null;
function randomPageCharacter(alt) {
  const image = randomCharacter("page-character", alt);
  const placements = ["character-left-top", "character-right-top", "character-left-bottom", "character-right-bottom"];
  const choices = placements.filter(placement => placement !== lastCharacterPlacement);
  lastCharacterPlacement = choices[Math.floor(Math.random() * choices.length)];
  image.classList.add(lastCharacterPlacement);
  const sizes = [210, 230, 250];
  image.style.setProperty("--character-size", sizes[Math.floor(Math.random() * sizes.length)] + "px");
  return image;
}

function renderTopicFigure(topicKey) {
  const title = topics[topicKey]?.title || "Stoichiometry";
  const image = randomCharacter("topic-character", "Pixel-art scientist for " + title);
  topicFigure.replaceChildren(image);
  topicFigure.setAttribute("aria-label", image.alt);
}

// Keep bookmarks from the separate Mass-Mole lesson working after the merge.
function showPage() {
  lesson.querySelectorAll(".practice-grass-character").forEach(image => image.remove());
  interactiveLayoutObserver?.disconnect();
  interactiveLayoutObserver = null;
  previous.style.removeProperty("top");
  next.style.removeProperty("top");
  lesson.style.removeProperty("min-height");
  lockHint.hidden = true;
  previous.hidden = false;
  next.classList.remove("practice-see-results");
  const legacy = location.hash.match(/^#mass(?:\/(\d+))?$/);
  if (legacy) {
    const oldPages = [0, 1, 7, 8, 9, 2, 3, 4, 10, 11, 12, 13];
    const page = oldPages[Number(legacy[1])];
    history.replaceState(null, "", page ? "#ratio/" + page : "#ratio");
  }
  const route = location.hash.match(/^#(ratio|mass-mole|mass-to-mole|mole-to-mass|mole-to-mole|mass-to-mass)(?:\/(\d+|puzzle|practice))?$/);
  const topicKey = route?.[1] === "mass-mole" || route?.[1] === "mass-to-mole" ? "mole-to-mass" : route?.[1];
  finished = Boolean(completedTopics[topicKey]);
  const topicInfo = topics[topicKey];
  const topic = topicKey ? "#" + topicKey : "#ratio";
  const puzzleAvailable = topicKey === "ratio";
  const practiceAvailable = topicKey !== "ratio" && Boolean(practiceQuestions[topicKey]);
  puzzleButton.hidden = !puzzleAvailable;
  practiceButton.hidden = !practiceAvailable;
  modes.classList.toggle("no-puzzle", !puzzleAvailable);
  const number = Number(route?.[2]);
  const steps = topicInfo?.steps || [];
  const step = steps[number - 1];
  menu.hidden = Boolean(route);
  const playing = route?.[2] === "puzzle" && topicKey === "ratio" && finished;
  const playingPractice = route?.[2] === "practice" && practiceAvailable && finished;
  modes.hidden = !route || Boolean(step) || playing || playingPractice;
  lesson.hidden = !step && !playing && !playingPractice;
  next.hidden = false;
  next.textContent = "NEXT";

  if (playing) {
    replay = false;
    round = mastered;
    showPuzzle(topic);
  } else if (playingPractice) {
    restorePracticeState(topicKey);
    showPractice(topic, topicKey);
  } else if (step) {
    document.querySelector("#topic-title").textContent = topicInfo.title;
    progress.textContent = number + " / " + steps.length;
    progress.style.setProperty("--done", (100 * number / steps.length) + "%");
    previous.textContent = number === 1 ? "BACK" : "PREVIOUS";
    previous.href = number === 1 ? topic : topic + "/" + (number - 1);
    next.href = number === steps.length ? topic : topic + "/" + (number + 1);
    next.onclick = () => {
      if (number === steps.length) {
        finished = true;
        completedTopics[topicKey] = true;
        saveProgress();
      }
    };
    showStep(step);
    states.hidden = !work.querySelector(".state");
  } else if (route) {
    document.querySelector("#selected-topic").textContent = topicInfo.title;
    document.querySelector("#description").textContent = topicInfo.description;
    renderTopicFigure(topicKey);
    document.querySelector("#lesson-mode").href = topic + "/1";
    if (finished && puzzleAvailable) {
      puzzleButton.removeAttribute("aria-disabled");
      puzzleButton.removeAttribute("aria-describedby");
    } else if (puzzleAvailable) {
      puzzleButton.setAttribute("aria-disabled", "true");
      puzzleButton.setAttribute("aria-describedby", "lock-hint");
    }
    puzzleButton.onclick = () => {
      if (puzzleAvailable && finished) location.hash = topic + "/puzzle";
    };
    if (finished && practiceAvailable) {
      practiceButton.removeAttribute("aria-disabled");
      practiceButton.removeAttribute("aria-describedby");
    } else if (practiceAvailable) {
      practiceButton.setAttribute("aria-disabled", "true");
      practiceButton.setAttribute("aria-describedby", "lock-hint");
    }
    practiceButton.onclick = () => {
      if (practiceAvailable && finished) {
        resetPracticeState(topicKey);
        savePracticeState(topicKey);
        location.hash = topic + "/practice";
      }
    };
    lockHint.textContent = finished ? "Practice Mode is still in progress." : "Finish the lesson first.";
  }
  window.scrollTo(0, 0);
  fitPage();
  if (route && !playing && !playingPractice) document.querySelector(step ? "#topic-title" : "#selected-topic").focus({preventScroll:true});
}

// Keep the locked modes focusable so keyboard and touch users get the hint too.
for (const button of document.querySelectorAll('#mode-panel [aria-disabled]')) {
  function showHint() {
    lockHint.hidden = !button.hasAttribute("aria-disabled");
  }
  button.addEventListener("pointerenter", showHint);
  button.addEventListener("focus", showHint);
  button.addEventListener("click", showHint);
  button.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch") lockHint.hidden = true;
  });
  button.addEventListener("blur", () => { lockHint.hidden = true; });
}
document.addEventListener("pointerdown", event => {
  if (!event.target.closest("[aria-disabled]")) lockHint.hidden = true;
});

window.addEventListener("resize", fitPage);
window.addEventListener("hashchange", showPage);
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && !lockHint.hidden) {
    lockHint.hidden = true;
    return;
  }
  if (event.target.matches("input:not([type=range])") || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target.matches("[type=range]") && event.key.startsWith("Arrow")) return;
  if (event.key === "Escape") {
    location.hash = lesson.hidden ? "" : location.hash.split("/")[0];
  } else if (!lesson.hidden && !next.hidden && event.key === "ArrowRight") {
    next.click();
  } else if (!lesson.hidden && event.key === "ArrowLeft") {
    previous.click();
  }
});
showPage();
