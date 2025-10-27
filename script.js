// Sentences to type
let sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing speed tests help you practice and improve.",
  "JavaScript makes websites more interactive."
];

let textDisplay = document.getElementById("text-display");
let inputArea = document.getElementById("input-area");
let result = document.getElementById("result");

let startTime = 0;
let endTime = 0;
let started = false;
let currentText = "";

// Show a random sentence
function showText() {
  let randomIndex = Math.floor(Math.random() * sentences.length);
  currentText = sentences[randomIndex];
  textDisplay.textContent = currentText;
  inputArea.value = "";
  result.textContent = "";
  started = false;
}

// When user types
inputArea.addEventListener("input", function() {
  // Start timer on first key press
  if (!started) {
    started = true;
    startTime = new Date();
  }

  // Check if typed text matches
  if (inputArea.value === currentText) {
    endTime = new Date();
    showResult();
  }
});

// Calculate and display result
function showResult() {
  let timeTaken = (endTime - startTime) / 1000; // in seconds
  let words = currentText.split(" ").length;
  let speed = Math.round((words / timeTaken) * 60);
  result.innerHTML = "Done👍<br>Time: " + timeTaken.toFixed(2) + "s<br>Speed: " + speed + " WPM";
}

// Reset button
function resetTest() {
  showText();
}

// Show first sentence on page load
showText();
