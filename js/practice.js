
const results = document.querySelector("#results");

// adds one line to the page
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const myName = "Saja Alsarahin";
const myCity = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}`);

// Task 2: Returns Child, Adult or Senior based on age
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of UTM places
const places = ["Instructional Centre", "Deerfield Hall", "Hazel McCallion Library", "Student Centre", "Blind Duck"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Array of objects
const menu = [
  { title: "Iced Capp", category: "Drinks", price: 4 },
  { title: "Timbits", category: "Snacks", price: 3 },
  { title: "Chicken Wings", category: "Meals", price: 14 },
  { title: "Steeped Tea", category: "Drinks", price: 2 },
];
for (const item of menu) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Adds up every price and returns the total
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}
show(`Total price: $${totalPrice(menu)}`);