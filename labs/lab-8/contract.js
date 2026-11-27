'use strict';


const contract = (fn, ...types) => {
  const innerFunction = (...args) => {
    for(let i = 0; i < args.length; i++) {
        if (typeof args[i] !== types[i].name.toLowerCase()) {
            throw new TypeError('Wrong type of argument.');
        }
    }

    const result = fn(...args);

    if(typeof result !== types[types.length - 1].name.toLowerCase()) {
        throw new TypeError('Wrong type of argument.');
    }

    return result;
  }
  return innerFunction;
}

const add = (a, b) => a + b;

const addNumbers = contract(add, Number, Number, Number);

console.log(addNumbers(2, 3));
