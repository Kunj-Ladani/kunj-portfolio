const quizData = [
  {q: "Which temple is known as the richest temple in India?", options: ["Tirupati Balaji", "Somnath", "Kedarnath", "Badrinath"], answer: 0},
  {q: "Where is the famous Sun Temple located?", options: ["Konark", "Puri", "Madurai", "Dwarka"], answer: 0},
  {q: "Which temple is dedicated to Lord Jagannath?", options: ["Puri", "Varanasi", "Ayodhya", "Kanchipuram"], answer: 0},
  {q: "In which state is the Meenakshi Temple located?", options: ["Kerala", "Tamil Nadu", "Andhra Pradesh", "Karnataka"], answer: 1},
  {q: "Which is the oldest temple in India?", options: ["Mundeshwari Temple", "Somnath Temple", "Ellora Caves", "Khajuraho"], answer: 0},
  {q: "Where is Kedarnath Temple located?", options: ["Himachal Pradesh", "Uttarakhand", "Jammu & Kashmir", "Sikkim"], answer: 1},
  {q: "Which temple is called the Golden Temple?", options: ["Tirupati", "Amritsar", "Kashi Vishwanath", "Somnath"], answer: 1},
  {q: "Who built the Brihadeeswara Temple?", options: ["Chola King Raja Raja I", "Ashoka", "Akbar", "Harshavardhana"], answer: 0},
  {q: "Where is Somnath Temple located?", options: ["Madhya Pradesh", "Gujarat", "Rajasthan", "Maharashtra"], answer: 1},
  {q: "Which temple is in Ayodhya?", options: ["Ram Mandir", "Jagannath Mandir", "Venkateswara Temple", "Badrinath"], answer: 0},
  {q: "Where is Kamakhya Temple located?", options: ["Assam", "Odisha", "Bihar", "Uttar Pradesh"], answer: 0},
  {q: "Which temple is located in Madurai?", options: ["Meenakshi Amman Temple", "Kashi Vishwanath", "Jagannath Temple", "Siddhivinayak"], answer: 0},
  {q: "Which temple is famous in Varanasi?", options: ["Kashi Vishwanath", "Somnath", "Ramanathaswamy", "Jagannath"], answer: 0},
  {q: "Where is Lingaraja Temple located?", options: ["Odisha", "Karnataka", "Tamil Nadu", "Madhya Pradesh"], answer: 0},
  {q: "Which temple is dedicated to Lord Venkateswara?", options: ["Tirupati Balaji", "Jagannath", "Rameshwaram", "Badrinath"], answer: 0},
  {q: "Which temple is in Rameshwaram?", options: ["Ramanathaswamy Temple", "Somnath Temple", "Konark Temple", "Jagannath Temple"], answer: 0},
  {q: "Where is Akshardham Temple located?", options: ["Delhi", "Ahmedabad", "Surat", "Jaipur"], answer: 0},
  {q: "Which temple is famous for erotic sculptures?", options: ["Khajuraho", "Ellora", "Ajanta", "Konark"], answer: 0},
  {q: "Where is Mahakaleshwar Temple?", options: ["Ujjain", "Nashik", "Indore", "Bhopal"], answer: 0},
  {q: "Which temple is called 'Dwarkadhish Temple'?", options: ["Dwarka", "Mathura", "Varanasi", "Haridwar"], answer: 0}
];

let currentQ = 0;
let score = 0;
let timer;
let timeLeft = 20;

function startQuiz() {
  document.getElementById("studentForm").style.display = "none";
  document.getElementById("quizBox").style.display = "block";
  loadQuestion();
}

function loadQuestion() {
  if (currentQ >= quizData.length) {
    endQuiz();
    return;
  }

  let q = quizData[currentQ];
  document.getElementById("question").innerText = q.q;
  let optionsHTML = "";
  q.options.forEach((opt, i) => {
    optionsHTML += `<button id="opt${i}" onclick="checkAnswer(${i})">${opt}</button>`;
  });
  document.getElementById("options").innerHTML = optionsHTML;

  // Reset Timer
  timeLeft = 20;
  document.getElementById("timeText").innerText = "Time Left: 20s";
  let timerLine = document.getElementById("timerLine");
  timerLine.style.animation = "none";
  void timerLine.offsetWidth; // restart animation
  timerLine.style.animation = "flow 20s linear forwards";

  clearInterval(timer);
  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  timeLeft--;
  document.getElementById("timeText").innerText = "Time Left: " + timeLeft + "s";
  if (timeLeft <= 0) {
    clearInterval(timer);
    currentQ++;
    loadQuestion();
  }
}

function checkAnswer(selected) {
  clearInterval(timer);
  let correctAns = quizData[currentQ].answer;

  // disable all buttons
  let buttons = document.querySelectorAll("#options button");
  buttons.forEach(btn => btn.disabled = true);

  if (selected === correctAns) {
    document.getElementById("opt" + selected).style.backgroundColor = "green";
    score++;
  } else {
    document.getElementById("opt" + selected).style.backgroundColor = "red";
    document.getElementById("opt" + correctAns).style.backgroundColor = "green";
  }

  // go next after 1.5s
  setTimeout(() => {
    currentQ++;
    loadQuestion();
  }, 1500);
}

function endQuiz() {
  document.getElementById("quizBox").style.display = "none";
  document.getElementById("resultBox").style.display = "block";
  document.getElementById("showName").innerText = document.getElementById("studentName").value;
  document.getElementById("showScore").innerText = score + " / " + quizData.length;
}
