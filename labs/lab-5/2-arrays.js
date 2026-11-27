'use strict';

const array = () => {
  const arr = [];

  const getElement = (index) => {
    return arr[index];
  }

  getElement.pop = () => {
    return arr.pop();
  }

  getElement.push = (value) => {
    return arr.push(value);
  }

  return getElement;
};

const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0)); 
console.log(arr(1)); 
console.log(arr(2)); 

console.log(arr.pop()); 
console.log(arr.pop()); 
console.log(arr.pop()); 

console.log(arr.pop());
