// GLOBAL VARIABLES (Global Scope)
const milkshakes = ["Vanilla", "Chocolate", "Strawberry"];
const burgers = ["Beef Burger", "Chicken Burger", "Veggie Burger"];

// FUNCTION (Function Scope)
function showMenu() {
  console.log("=== Flatburger Menu ===");

  // BLOCK SCOPE (inside loop)
  console.log("Milkshakes:");
  for (let i = 0; i < milkshakes.length; i++) {
    let item = milkshakes[i]; // block-scoped variable
    console.log("- " + item);
  }

  console.log("Burgers:");
  for (let i = 0; i < burgers.length; i++) {
    let item = burgers[i]; // block-scoped variable
    console.log("- " + item);
  }
}

// FUNCTION USING PARAMETERS
function addItem(category, newItem) {
  if (category === "milkshake") {
    milkshakes.push(newItem);
  } else if (category === "burger") {
    burgers.push(newItem);
  }
}

// CALL FUNCTIONS
showMenu();

addItem("burger", "Cheese Burger");

console.log("\nUpdated Menu:");
showMenu();