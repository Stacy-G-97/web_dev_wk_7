/* Part 2: Functions, Parameters & Return Values */

// Function with parameters to animate the box
function animateBox(action) {
  const box = document.getElementById("box");
  box.className = ""; // reset classes

  if (action === "slide") {
    box.classList.add("slide");
  } else if (action === "rotate") {
    box.classList.add("rotate");
  }
}

// Demonstrating local vs global scope
let globalMessage = "I am global!";

function showScopeExample(localMessage) {
  let result = `Global: ${globalMessage}, Local: ${localMessage}`;
  console.log(result);
  return result; // return value
}

// Part 3: Combining CSS & JS - Modal
function toggleModal(show) {
  const modal = document.getElementById("modal");

  if (show) {
    modal.classList.remove("hidden");
    modal.classList.add("show");
  } else {
    modal.classList.remove("show");
    modal.classList.add("hidden");
  }
}
