const parseButtons = (rows) => rows[0].split(' ').map((b) => b.replace(/\[|\]/g, ''));

export const partOne = (rows) => {
  const buttons = parseButtons(rows);
  const combinations = findCombinations(buttons);
  const results = [...new Set(combinations.map((c) => calculateCombo(c, 99999)))];
  return results.reduce((a, b) => a + b, 0);
};

const findCombinations = (buttons, MAX_BUTTONS = 3) => {
  const combinations = [];

  const buttonsToBuildFrom = [];
  for (const button of buttons) {
    for (let i = 0; i < MAX_BUTTONS; i++) {
      buttonsToBuildFrom.push(button);
    }
  }

  for (let i = 0; i < buttonsToBuildFrom.length; i++) {
    // Add single
    combinations.push([buttonsToBuildFrom[i]]);

    // Add pairs
    for (let j = i + 1; j < buttonsToBuildFrom.length; j++) {
      combinations.push([buttonsToBuildFrom[i], buttonsToBuildFrom[j]]);
    }

    // Add triplets
    for (let j = i + 1; j < buttonsToBuildFrom.length; j++) {
      for (let k = j + 1; k < buttonsToBuildFrom.length; k++) {
        combinations.push([buttonsToBuildFrom[i], buttonsToBuildFrom[j], buttonsToBuildFrom[k]]);
      }
    }
  }

  // Add permutations
  const permutations = [];
  for (const combo of combinations) {
    permutations.push(...findPermutations(combo));
  }
  combinations.push(...permutations);

  // Distinct combinations
  const distinctCombinations = [];
  const seen = new Set();
  for (const combo of combinations) {
    const key = combo.join(',');
    if (!seen.has(key)) {
      seen.add(key);
      distinctCombinations.push(combo);
    }
  }

  return distinctCombinations;
};

const findPermutations = (buttons) => {
  // Find all permutations of the buttons array, regardless of the number of buttons
  if (buttons.length <= 1) return [buttons];

  const permutations = [];
  const generate = (arr, m = []) => {
    if (arr.length === 0) {
      permutations.push(m);
    } else {
      for (let i = 0; i < arr.length; i++) {
        const curr = arr.slice();
        const next = curr.splice(i, 1);
        generate(curr.slice(), m.concat(next));
      }
    }
  };
  generate(buttons);

  return permutations;
};

const calculateCombo = (buttons, MAX_DIGITS = 4) =>
  buttons.reduce((value, button) => addStep(value, button, MAX_DIGITS), 0);

// Returns the raw next value for one button press, or undefined if no rule matches.
const applyButton = (currentAmount, button) => {
  // Append number
  if (button.length === 1) {
    return parseInt(`${currentAmount}${button}`);
  }

  // Multiply
  if (currentAmount > 0 && button[0] === '*') {
    return currentAmount * parseInt(button.slice(1));
  }

  // Divide
  if (currentAmount > 0 && button[0] === '/') {
    return Math.floor(currentAmount / parseInt(button.slice(1)));
  }

  // Switch digits
  if (button.length === 4 && button[2] === '>') {
    const from = button[0];
    const to = button[3];
    return parseInt(currentAmount.toString().replaceAll(from, to));
  }

  // Switch to octal
  if (currentAmount > 0 && button === 'oct') {
    return parseInt(currentAmount.toString(8));
  }

  // Remove last digit
  if (currentAmount > 0 && button === 'bksp') {
    const remaining = currentAmount.toString().slice(0, -1);
    return remaining === '' ? 0 : parseInt(remaining);
  }

  return undefined;
};

const addStep = (currentAmount, button, MAX_DIGITS = 4) => {
  if (currentAmount == null) return currentAmount;

  const nextResult = applyButton(currentAmount, button);
  if (nextResult === undefined) return 0;

  return nextResult.toString().length > MAX_DIGITS ? currentAmount : nextResult;
};

export const partTwo = (rows) => {
  const knownResults = new Set();
  const buttons = parseButtons(rows);

  const startingPoints = [...buttons.filter((b) => b.length === 1), '0'];

  const searchResult = (knownResults, buttons, currentAmount) => {
    const results = buttons.map((button) => addStep(currentAmount, button));
    const newResults = results.filter((r) => !knownResults.has(r));

    if (newResults.length === 0) {
      return;
    }
    for (const r of newResults) {
      knownResults.add(r);
      searchResult(knownResults, buttons, r);
    }
  };

  for (const start of startingPoints) {
    const currentAmount = parseInt(start);
    knownResults.add(currentAmount);
    searchResult(knownResults, buttons, currentAmount);
  }

  return Array.from(knownResults).reduce((acc, val) => acc + val, 0);
};
