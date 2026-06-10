var findKthPositive = function (arr, k) {
  let current = 1; //2 3 4 5 6 7 8 9 
  let i = 0; //1 2 3 4
  while (k > 0) {
    if (i < arr.length && arr[i] === current) {
      i++;
    } else {
      k--; //4 3 2 1 0
      if (k === 0) {
        return current;
      }
    }
    current++;
  }
};
console.log(findKthPositive([2, 3, 4, 7, 11], 5));