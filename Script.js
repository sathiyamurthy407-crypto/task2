// ======================================
// Task 1: Employee Registration
// ======================================

let employeeName = "Sathiyamurthy";
let employeeId = "EMP117";
let department = "Development";
let salary = 40000;
const isPermanent = true;

console.log(`
Employee Details
----------------
Name       : ${employeeName}
ID         : ${employeeId}
Department : ${department}
Salary     : ${salary}
Permanent  : ${isPermanent}
`);

// ======================================
// Task 2: Employee Skills
// ======================================

let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

console.log("First Skill :", skills[0]);
console.log("Third Skill :", skills[2]);
console.log("Last Skill :", skills[skills.length - 1]);
console.log("Total Skills :", skills.length);

// ======================================
// Task 3: Company Object
// ======================================

let company = {
  companyName: "Stackly IT",
  location: "Coimbatore",
  employees: 200,
  technologies: ["HTML", "CSS", "JavaScript", "React"]
};

console.log("Company Name :", company.companyName);
console.log("Location :", company.location);
console.log("Second Technology :", company.technologies[1]);
console.log("Total Technologies :", company.technologies.length);

// ======================================
// Task 4: Salary Calculator
// ======================================

let basicSalary = 30000;
let bonus = 5000;

let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.10;
let finalSalary = totalSalary - tax;

console.log("Basic Salary :", basicSalary);
console.log("Bonus :", bonus);
console.log("Total Salary :", totalSalary);
console.log("Tax :", tax);
console.log("Final Salary :", finalSalary);

// ======================================
// Task 5: Attendance Checker
// ======================================

let attendance = 92;

let examStatus =
  attendance >= 75 ? "Eligible for Exam" : "Not Eligible";

console.log("Attendance :", attendance);
console.log("Status :", examStatus);

// ======================================
// Task 6: Login Verification
// ======================================

let username = "admin";
let password = "12345";

let login =
  username === "admin" && password === "12345"
    ? "Login Successful"
    : "Invalid Credentials";

console.log(login);

// ======================================
// Task 7: Product Billing
// ======================================

let productName = "Laptop";
let productPrice = 45000;
let quantity = 2;

let totalBill = productPrice * quantity;

console.log(`
Product  : ${productName}
Price    : ${productPrice}
Quantity : ${quantity}
Total    : ${totalBill}
`);

// ======================================
// Task 8: Increment & Decrement
// ======================================

let visitors = 100;

console.log(++visitors); // 101 (Pre Increment)
console.log(visitors++); // 101 (Post Increment)
console.log(visitors);   // 102

console.log(--visitors); // 101 (Pre Decrement)
console.log(visitors--); // 101 (Post Decrement)
console.log(visitors);   // 100

// ======================================
// Task 9: Comparison Checker
// ======================================

console.log(10 == "10");    // true
console.log(10 === "10");   // false
console.log(20 != "20");    // false
console.log(20 !== "20");   // true
console.log(5 < 10);        // true
console.log(15 >= 20);      // false
console.log(100 <= 100);    // true

// ======================================
// Task 10: User Interaction
// ======================================

let empName = prompt("Enter Employee Name");
let empAge = prompt("Enter Employee Age");

let join = confirm("Do you want to join our company?");

join
  ? alert(`Welcome ${empName}`)
  : alert("Thank You");

// ======================================
// Final Challenge - Mini Employee Portal
// ======================================

let employee = {
  name: "sathiyamurthy",
  id: "EMP117",
  department: "Development",
  experience: 2,
  salary: 40000
};

let employeeSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Git",
  "Node.js"
];

let employeeBonus = 5000;
let employeeFinalSalary =
  employee.salary + employeeBonus;

let employeeAttendance = 94;

let exam =
  employeeAttendance >= 77
    ? "Eligible"
    : "Not Eligible";

let loginStatus =
  username === "admin" && password === "123456"
    ? "Success"
    : "Failed";

console.log(`
==============================
      EMPLOYEE PORTAL
==============================

Employee Name : ${employee.name}
Employee ID   : ${employee.id}
Department    : ${employee.department}
Experience    : ${employee.experience} Years
Salary        : ₹${employee.salary}
Bonus         : ₹${employeeBonus}
Final Salary  : ₹${employeeFinalSalary}

Skills        : ${employeeSkills.join(", ")}

Attendance    : ${employeeAttendance}%
Exam Status   : ${exam}
Login Status  : ${loginStatus}

Company       : ${company.companyName}
Location      : ${company.location}

==============================
`);





