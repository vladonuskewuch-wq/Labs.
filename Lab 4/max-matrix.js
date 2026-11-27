const max = (matrix) => {
  let currentMax = matrix[0][0];
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] > currentMax) {
        currentMax = matrix[i][j];
      }
    }
  }
  return currentMax;
};

const m = max([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
console.log(m); // 9