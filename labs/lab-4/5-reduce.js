'use strict';

const sum = (...args) => {
    return args.reduce((previous, current) => (previous + current), 0);
  };

  console.log(sum(1, 2, 3, 4));
