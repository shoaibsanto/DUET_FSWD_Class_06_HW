let employees = [
  { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
  { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
  { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
  { name: "shohel", experience: 0, starting: 29000, increment: 4000 }
];

function calculateTotalMonthlySalary(employeeList) {
  let totalSalaryWeHaveToPay = 0;

  for (let i = 0; i < employeeList.length; i++) {
    let emp = employeeList[i];
    
    let totalIncrement = emp.experience * emp.increment;
    let presentSalary = emp.starting + totalIncrement;
    
    totalSalaryWeHaveToPay = totalSalaryWeHaveToPay + presentSalary;
  }
  
  return totalSalaryWeHaveToPay;
}

console.log("Total Monthly Salary of All Employees: ", calculateTotalMonthlySalary(employees));
