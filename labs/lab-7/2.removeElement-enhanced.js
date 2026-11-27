'use strict';

const array = [1, 2, 3, 4, 5, 6, 7];

const removeElement = (arr, ...elements) => {
  for (const element of elements) {
    arr.splice(arr.indexOf(element), 1);
  }
}

removeElement(array, 1, 5, 7);
console.log(array);
