'use strict';

const array = [1, 2, 2, 5, 6, 6];

const unique = (arr) => {
  const result = [];
  for (const element of arr) {
    if (!result.includes(element)) {
        result.push(element);
    }
  }
  return result;
}

console.log(unique(array));
