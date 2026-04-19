function calculateElectronicsBudget(laptopQuantity, tabletQuantity, mobileQuantity) {
  let laptopPrice = 35000;
  let tabletPrice = 15000;
  let mobilePrice = 20000;

  let totalLaptopCost = laptopQuantity * laptopPrice;
  let totalTabletCost = tabletQuantity * tabletPrice;
  let totalMobileCost = mobileQuantity * mobilePrice;

  let totalCost = totalLaptopCost + totalTabletCost + totalMobileCost;
  
  return totalCost;
}

console.log("Total Budget Needed: ", calculateElectronicsBudget(2, 1, 3));
