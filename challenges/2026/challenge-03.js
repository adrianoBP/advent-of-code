export const partOne = (rows) => {
  const fullMap = rows.map(row => row.split(''));

  let counter = 0;

  const positionsWithTree = [];

  for (let y = 0; y < fullMap.length; y++) {
    for (let x = 0; x < fullMap[y].length; x++) {
      if (fullMap[y][x] === '.') continue;
      positionsWithTree.push([y, x]);
    }
  }

  for (const [y, x] of positionsWithTree) {
    const treesOnSameYAfter = positionsWithTree.filter(([ty, tx]) => ty === y && tx > x && tx !== x);
    const treesOnSameXAfter = positionsWithTree.filter(([ty, tx]) => tx === x && ty > y && ty !== y);

    // Skip if there are no other trees on the same row or column
    if (treesOnSameYAfter.length === 0 || treesOnSameXAfter.length === 0) {
      continue;
    }

    for (const [ty, tx] of treesOnSameYAfter) {
      const distanceY = tx - x;

      const bottomLeftCorner = [y + distanceY, x];
      const bottomRightCorner = [y + distanceY, x + distanceY];

      if (fullMap[bottomLeftCorner[0]]?.[bottomLeftCorner[1]] === '#' && fullMap[bottomRightCorner[0]]?.[bottomRightCorner[1]] === '#') {
        counter++;
      }
    }
  }

  return counter;
};

export const partTwo = (rows, raw) => {
  const fullMap = rows.map(row => row.split(''));

  let counter = 0;

  const positionsWithTree = [];

  for (let y = 0; y < fullMap.length; y++) {
    for (let x = 0; x < fullMap[y].length; x++) {
      if (fullMap[y][x] === '.') continue;
      positionsWithTree.push([y, x]);
    }
  }

  const maxX = fullMap[0].length - 1;
  const maxY = fullMap.length - 1;

  for (let i = 0; i < positionsWithTree.length; i++) {
    const [y, x] = positionsWithTree[i];

    const foundSquares = new Set();
    const foundAreas = new Set();
    const foundSquaresTuple = new Set();

    for (let j = i + 1; j < positionsWithTree.length; j++) {
      const [ay, ax] = positionsWithTree[j];

      const xDelta = Math.abs(ax - x);
      const yDelta = Math.abs(ay - y);

      const sideLength = Math.sqrt(xDelta * xDelta + yDelta * yDelta);

      let bx, by, cx, cy;

      const clockwise = ax > x;

      if (clockwise) {
        bx = ax - yDelta;
        by = ay + xDelta;
      } else {
        bx = ax + yDelta;
        by = ay + xDelta;
      }

      if (clockwise) {
        cx = bx - xDelta;
        cy = by - yDelta;
      } else {
        cx = bx + xDelta;
        cy = by - yDelta;
      }

      if (bx > maxX || by > maxY || cx > maxX || cy > maxY || bx < 0 || by < 0 || cx < 0 || cy < 0) {
        continue;
      }

      if (fullMap[y]?.[x] === '#' && fullMap[ay]?.[ax] === '#' && fullMap[by]?.[bx] === '#' && fullMap[cy]?.[cx] === '#') {
        const sortedSquareTouple = JSON.stringify([{ x, y }, { x: ax, y: ay }, { x: bx, y: by }, { x: cx, y: cy }].sort((a, b) => a.x - b.x || a.y - b.y));
        if (foundSquaresTuple.has(sortedSquareTouple)) {
          continue;
        }
        foundSquaresTuple.add(sortedSquareTouple);

        foundSquares.add([{ x, y }, { x: ax, y: ay }, { x: bx, y: by }, { x: cx, y: cy }]);
      }
    }

    counter += foundSquares.size;
  }

  return counter;
};
