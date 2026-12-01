export const partOne = (rows) => {
  const map = new Map();
  for (const id of rows) {
    if (map.has(id)) { map.set(id, map.get(id) + 1); } else map.set(id, 1);
  }

  const topResults = [...map.entries()].sort((a, b) => b[1] - a[1]);
  return topResults[0][0] * topResults[1][0] * topResults[2][0];
};

export const partTwo = (rows) => {
  const map = new Map();
  for (const id of rows) {
    if (map.has(id)) { map.set(id, map.get(id) + 1); } else map.set(id, 1);
  }

  const topResults = [...map.entries()].sort((a, b) => a[1] - b[1]);
  return topResults[0][0] * topResults[1][0] * topResults[2][0];
};
