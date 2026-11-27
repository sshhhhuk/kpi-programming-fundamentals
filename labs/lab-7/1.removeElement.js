'use strict';

const array = [1, 2, 3, 4, 5, 6, 7];

const removeElement = (arr, element) => {
    return arr.splice(arr.indexOf(element));
}

removeElement(array, 5);
console.log(array);
