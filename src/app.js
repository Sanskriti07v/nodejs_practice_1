// employeeManager.js
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let employees = [
  { name: "Alice", id: "E101" },
  { name: "Bob",   id: "E102" },
  { name: "Charlie", id: "E103" }
];

function menu() {
  console.log("\nEmployee Management System");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Remove Employee");
  console.log("4. Exit");
  rl.question("Enter your choice: ", handleChoice);
}

function handleChoice(choice) {
  switch (choice.trim()) {
    case "1":
      rl.question("Enter employee name: ", name => {
        rl.question("Enter employee ID: ", id => {
          employees.push({ name, id });
          console.log(`Employee ${name} (ID: ${id}) added successfully.`);
          menu();
        });
      });
      break;

    case "2":
      console.log("\nEmployee List:");
      if (employees.length === 0) console.log("No employees found.");
      else employees.forEach((e, i) =>
        console.log(`${i + 1}. Name: ${e.name}, ID: ${e.id}`)
      );
      menu();
      break;

    case "3":
      rl.question("Enter employee ID to remove: ", id => {
        const idx = employees.findIndex(e => e.id === id.trim());
        if (idx >= 0) {
          const removed = employees.splice(idx, 1)[0];
          console.log(`Employee ${removed.name} (ID: ${removed.id}) removed successfully.`);
        } else {
          console.log("Employee not found.");
        }
        menu();
      });
      break;

    case "4":
      console.log("Exiting...");
      rl.close();
      break;

    default:
      console.log("Invalid choice.");
      menu();
  }
}

menu();
