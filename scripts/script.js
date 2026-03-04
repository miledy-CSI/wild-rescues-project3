/*
Name: Miledy Carreño
File: script.js
Date: 2026-02-25
*/

// FAQ answers
var answers = [
  "Step back and observe the situation for a few minutes. Wait to see if a parent arrives. If the animal is in immediate danger of a predator or is in the road, remove the baby and bring to a rescue center.",
  "Look for unusual behavior such as aggression, confusion, foaming at the mouth, or trouble walking. Do not approach the animal and contact animal control or a rescue organization.",
  "No. Parent birds will not abandon their babies if you touch them. If the baby is injured or in danger, contact a rescue center.",
  "You can volunteer by contacting Wild Rescues directly. You may help with animal care, cleaning, feeding, and support tasks.",
];

// Hamburger menu function
function hamburger() {
  var nav = document.getElementById("nav-links");
  if (!nav) return;
  nav.style.display = nav.style.display === "block" ? "none" : "block";
}

// FAQ function
function showAnswer(index) {
  var answerBox = document.getElementById("answer");
  var response = document.getElementById("response");
  if (!answerBox || !response) return;

  answerBox.style.display = "block";
  response.textContent = answers[index];
}

// Default answer on FAQ page load (matches screenshot behavior)
document.addEventListener("DOMContentLoaded", function () {
  if (
    document.getElementById("answer") &&
    document.getElementById("response")
  ) {
    showAnswer(0);
  }
});
