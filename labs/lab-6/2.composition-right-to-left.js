'use strict';

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

  const pipe = (...fns) => {
    const errors = [];
    for (let i = 0; i < fns.length; i++){
      if (typeof fns[i] !== 'function') {
        throw new Error ('Wrong type of argument.');
      }
    }
    const innerFunction = (x) =>{
      try{
        for (let i = fns.length - 1; i >= 0; i--){
            x = fns[i](x);
        }
      }catch(e){
        for (const error of errors) {
          error(e);
        }
        return undefined;
      }
      return  x;
    }
    innerFunction.on = (error, handler) =>{
        errors.push(handler);
    } 
    return innerFunction;
}

const f = pipe (inc, twice);

console.log(f(2));  
