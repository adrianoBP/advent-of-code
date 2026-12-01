const countOccurrences = (containers) => {
  const counts = new Map();
  for (const id of containers) { counts.set(id, (counts.get(id) || 0) + 1); }
  return counts;
};

const sortByCountDesc = (map) => [...map.entries()].sort((a, b) => b[1] - a[1]);

const productOfIds = (entries) => entries.reduce((acc, [id]) => acc * id, 1);


export const partOne = (rows) => productOfIds(sortByCountDesc(countOccurrences(rows)).slice(0, 3));

export const partTwo = (rows) => productOfIds(sortByCountDesc(countOccurrences(rows)).slice(-3));
