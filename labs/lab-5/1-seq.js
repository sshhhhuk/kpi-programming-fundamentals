'use strict';

const seq = (...args) => {
    const functions = args;
  const innerFunction = (value) => {
    if (typeof value === 'function') {
        functions.push(value);
        return innerFunction;
    }
    if (typeof value === 'number') {
      while(functions.length > 0){ 
        value = functions.pop()(value);
      }
      return value;
    }
 }  
    return innerFunction;
}

console.log(seq(x => x + 7) (x => x * 2)(5));

