function countOccurrences(numbers, findNumber) {
  let count = 0;
  
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === findNumber) {
      count = count + 1;
    }
  }
  return count;
}

console.log("Count is: ", countOccurrences([5,6,11,12,98,5], 5));
console.log("Count is: ", countOccurrences([5,6,11,12,98,5], 25));
