let friends = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

function smallestName(namesArray) {
  let smallest = namesArray[0];
  
  for (let i = 1; i < namesArray.length; i++) {
    if (namesArray[i].length < smallest.length) {
      smallest = namesArray[i];
    }
  }
  return smallest;
}

console.log("Smallest Name: ", smallestName(friends));
