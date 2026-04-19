let heightsOfFriends = [167, 190, 120, 165, 137];

function findLowest(numbers) {
  let lowest = numbers[0];
  
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < lowest) {
      lowest = numbers[i];
    }
  }
  return lowest;
}

console.log("Lowest height is: ", findLowest(heightsOfFriends));
