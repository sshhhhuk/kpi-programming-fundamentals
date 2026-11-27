'use strict';

const max = (arr) => {
 let result = arr[0][0];

    for (const row of arr) {
      for (const column of row) {
        if(result < column) {
           result = column;
        }
      } 
    }
 return result;    
};  

const m = max(
  [[1, 2, 3], 
  [4, 5, 6], 
  [7, 8, 9]]
);

  console.log(m);
