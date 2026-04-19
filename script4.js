function findLongestWord(sentence) {
  let words = sentence.split(" ");
  let longestWord = "";
  
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longestWord.length) {
      longestWord = words[i];
    }
  }
  return longestWord;
}

console.log("Longest Word: ", findLongestWord("I am learning Programming to become a programmer"));
