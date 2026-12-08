/**
 * Main entry point for the CMPM 121 Section Activity
 */

console.log("🎮 CMPM 121 - Starting...");

let counter: number = 0;

document.body.innerHTML = `
  <h1>CMPM 121 Project</h1>
  <p>Counter: <span id="counter">0</span></p>
  <button id="increment">Click Me!</button>
  <p id="message"></p>
`;

const button = document.getElementById("increment")!;
const counterElement = document.getElementById("counter")!;
const messageElement = document.getElementById("message")!;

button.addEventListener("click", () => {
  counter++;
  counterElement.textContent = counter.toString();

  if (counter % 10 === 0) {
    messageElement.textContent = `Nice, you hit ${counter} clicks!`;
  } else {
    messageElement.textContent = "";
  }
});
