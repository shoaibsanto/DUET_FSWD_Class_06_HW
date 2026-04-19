let phones = [
  { model: "PhoneA", brand: "Iphone", price: 95000 },
  { model: "PhoneB", brand: "Samsung", price: 40000 },
  { model: "PhoneC", brand: "Oppo", price: 26000 },
  { model: "PhoneD", brand: "Nokia", price: 35000 },
  { model: "PhoneE", brand: "Iphone", price: 105000 },
  { model: "PhoneF", brand: "HTC", price: 48000 },
];

function findAveragePhonePrice(phoneList) {
  let totalPrice = 0;
  
  for (let i = 0; i < phoneList.length; i++) {
    totalPrice = totalPrice + phoneList[i].price;
  }
  
  let averagePrice = totalPrice / phoneList.length;
  return averagePrice;
}

console.log("Average Phone Price: ", findAveragePhonePrice(phones));
