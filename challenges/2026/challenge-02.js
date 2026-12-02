const sizes = ['r', 'o', 'y', 'g', 'b', 'v'];

export const partOne = (_, input) => {
  const instructions = input.split('');


  let counter = 0;
  for (let i = 0; i < instructions.length; i++) {
    const instruction = instructions[i];

    const currentInstructionIndex = sizes.indexOf(instruction);
    const previousInstruction = i === 0 ? 'r' : instructions[i - 1];
    const previousInstructionIndex = sizes.indexOf(previousInstruction);


    if (currentInstructionIndex === previousInstructionIndex) {
      counter += 6;
      continue;
    }

    if (currentInstructionIndex > previousInstructionIndex) {
      counter += (currentInstructionIndex - previousInstructionIndex);
      continue;
    }

    counter += 6 - (previousInstructionIndex - currentInstructionIndex);
  }

  return counter;
};

export const partTwo = (_, input) => {
  const groups = input.split('').reduce((acc, curr) => {
    acc.set(curr, (acc.get(curr) || 0) + 1);
    return acc;
  }, new Map());

  let counter = 0;
  let lastFoundInstruction = '';
  const sizesReversed = ['r', 'v', 'b', 'g', 'y', 'o'];
  for (let i = 0; i < sizes.length; i++) {
    const size = sizesReversed[i];
    if (!groups.has(size)) continue;

    let distance = 6;
    if (i > 0) {
      const currentIndex = sizes.indexOf(size);
      const lastFoundIndex = sizes.indexOf(lastFoundInstruction);

      if (currentIndex > lastFoundIndex) {
        distance = currentIndex - lastFoundIndex;
      } else {
        distance = 6 - (lastFoundIndex - currentIndex);
      }
    }


    counter += (groups.get(size) - 1) * 6 + distance;
    lastFoundInstruction = size;
  }

  return counter;
};
