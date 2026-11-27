'use strict';

const array1 = [1, 2, 2, 5, 6, 6];
const array2 = [2, 6];

const difference = (arr1, arr2) => {
  const result = [];
  for (const element of arr1) {
    if (!arr2.includes(element)) {
        result.push(element);
    }
  }
  return result;
}

console.log(difference(array1, array2));
