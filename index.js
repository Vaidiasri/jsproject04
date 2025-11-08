let startButton = document.getElementById('start-button');
let input = document.getElementById('text-input');
let timerDisplay = document.getElementById('timer');
let textDisplay = document.getElementById('text-display');

let wordsTypedDisplay = document.getElementById('words-typed');
let accuracyDisplay = document.getElementById('accuracy');
let wpmDisplay = document.getElementById('wpm');
let timeDisplay = document.getElementById('time');

let timer;
let startTime;
let elapsedTime = 0;
let currentParagraph = "";

let paragraphs = [
  "JavaScript is the language of the web and it is one of the most powerful tools a developer can learn. It helps to bring interactivity and life to web pages.",
  "Practice is the key to becoming a better programmer. The more you build, the more you understand how things work behind the scenes.",
  "Coding is not just about syntax or logic, it is about solving problems and creating solutions that make life easier and more efficient.",
  "Frontend development combines creativity with logic. You can turn simple ideas into beautiful and functional user experiences using HTML, CSS, and JavaScript.",
  "Debugging is an essential part of development. Every error is an opportunity to learn and understand your code more deeply.",
  "Consistency is more important than intensity when learning to code. Small efforts every day can lead to big achievements over time.",
  "The best way to master programming is by building projects. Each project you complete improves your understanding of logic, design, and real-world problem solving.",
  "Success in coding comes from curiosity, patience, and persistence. Every great developer was once a beginner who refused to give up.",
  "APIs are the backbone of modern applications. They allow different systems to communicate and share data efficiently.",
  "Learning JavaScript is like learning how to control the web. It gives you the power to build interactive and intelligent applications."
];

startButton.addEventListener('click', () => {
  if (timer) clearInterval(timer);

  // Reset
  input.disabled = false;
  input.value = "";
  input.focus();
  wordsTypedDisplay.innerText = 0;
  accuracyDisplay.innerText = 0;
  wpmDisplay.innerText = 0;
  timeDisplay.innerText = 0;

  // Random paragraph
  let randomIndex = Math.floor(Math.random() * paragraphs.length);
  currentParagraph = paragraphs[randomIndex];
  textDisplay.innerText = currentParagraph;

  // Start timer
  startTime = Date.now();
  timer = setInterval(() => {
    elapsedTime = Math.floor((Date.now() - startTime) / 1000);
    timerDisplay.innerText = `Time: ${elapsedTime}s`;
    timeDisplay.innerText = elapsedTime;
  }, 1000);
});

input.addEventListener('input', () => {
  let inputValue = input.value;

  // If completed
  if (inputValue === currentParagraph) {
    clearInterval(timer);
    input.disabled = true;

    let words = inputValue.split(" ").length;
    let minutes = elapsedTime / 60;
    let wpm = Math.round(words / minutes);

    let correctChars = 0;
    for (let i = 0; i < inputValue.length; i++) {
      if (inputValue[i] === currentParagraph[i]) {
        correctChars++;
      }
    }
    let accuracy = ((correctChars / currentParagraph.length) * 100).toFixed(2);

    wordsTypedDisplay.innerText = words;
    accuracyDisplay.innerText = accuracy;
    wpmDisplay.innerText = wpm;
  }
});
