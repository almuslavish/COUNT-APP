let count = 0;

// Function to display the counter
function updateCount() {
  document.getElementById("count").innerHTML = count;
}

// Function to increase the counter
function increment() {
  count++;
  updateCount();
}

// Function to decrease the counter
function decrement() {
  count--;
  updateCount();
}