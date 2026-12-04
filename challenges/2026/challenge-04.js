export const partOne = (rows) => {
  let counter = 0;
  for (const row of rows) {
    const trimmed = row.replace(/^\?*|\?*$/g, '');

    if (trimmed.length === 0) {
      counter++;
      continue;
    }

    const LIMIT = 20;

    // [{character: a, index: 0}, ]
    const atIndexes = [];
    for (let i = 0; i < trimmed.length; i++) {
      atIndexes.push({ character: trimmed[i], index: i });
    }

    for (let gap = 1; gap <= LIMIT; gap++) {
      if (checkCharacters(atIndexes, gap)) {
        counter += gap;
        break;
      }
    }
  }

  return counter;
};

const validBackwards = (character, atIndexes, gap) => {
  for (let i = character.index; i >= 0; i -= gap) {
    if (atIndexes[i].character !== character.character && atIndexes[i].character !== '?') return false;
  }
  return true;
};

const validForwards = (character, atIndexes, gap) => {
  for (let i = character.index; i < atIndexes.length; i += gap) {
    if (atIndexes[i].character !== character.character && atIndexes[i].character !== '?') return false;
  }
  return true;
};

const checkCharacters = (atIndexes, gap) => {
  for (const character of atIndexes) {
    if (character.character === '?') continue;
    if (!validBackwards(character, atIndexes, gap)) return false;
    if (!validForwards(character, atIndexes, gap)) return false;
  }
  return true;
};

export const partTwo = (rows, raw) => {
  const inOneRow = rows.join('');

  const trimmed = inOneRow.replace(/^\?*|\?*$/g, '');

  const LIMIT = 10000;

  // [{character: a, index: 0}, ]
  const atIndexes = [];
  for (let i = 0; i < trimmed.length; i++) {
    atIndexes.push({ character: trimmed[i], index: i });
  }

  for (let gap = 1; gap <= LIMIT; gap++) {
    if (checkCharacters(atIndexes, gap)) {
      return gap;
    }
  }

  return 0;
};
