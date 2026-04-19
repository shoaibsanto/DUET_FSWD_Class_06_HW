function randomBetween10And20() {
  let randomNum = Math.random() * 11; 
  let result = Math.floor(randomNum) + 10;
  
  return result;
}

console.log("Random Number (10-20): ", randomBetween10And20());
