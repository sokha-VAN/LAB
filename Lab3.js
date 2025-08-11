//#3 Count even numbers.

let nums = [2, 5, 8, 11, 14, 17, 20];
let evenNum = nums.filter(num => num % 2 === 0).length;
console.log(evenNum);