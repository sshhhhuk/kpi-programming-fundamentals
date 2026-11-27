'use strict';

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

  const pipe = (...fns) => {
    for (let i = 0; i < fns.length; i++){
        if (typeof fns[i] !== 'function') {
            throw new Error ('Wrong type of argument.');
        }
    }
    const innerFunction = (x) =>{
        for (let i = 0; i < fns.length; i++){
            x = fns[i](x);
        }
      return  x;
    }
    return innerFunction;
}

const f = pipe (inc, twice);
const y = pipe (5, inc);

console.log(f(2));  
console.log(y(5))
