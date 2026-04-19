function countVowels(text) {
  let count = 0;
  let lowerText = text.toLowerCase();
  
  for (let i = 0; i < lowerText.length; i++) {
    let letter = lowerText[i];
    
    if (letter === 'a' || letter === 'e' || letter === 'i' || letter === 'o' || letter === 'u') {
      count = count + 1;
    }
  }
  return count;
}

console.log("Total Vowels: ", countVowels("Programming"));
