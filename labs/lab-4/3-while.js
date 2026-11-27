'use strict';

const sum = (...args) => {
  let result = 0;
  let i = 0;

  while(args.length > 0) {
    result += args.pop();
  }

  return result;
}

  console.log(sum(1, 2, 3, 4));
