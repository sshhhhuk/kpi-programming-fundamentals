'use strict';

const sum = (...args) => {
  let result = 0;

  for (const element of args) {
    result += element;
  }
  return result
}

console.log(sum(1, 2, 3, 4));

