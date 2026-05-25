// Background Sports Icons
const icons = ["⚽","🏀","🎾","🏏","🏐","🏓","🥊","🏸","⛳","🥋"];
const bg = document.getElementById("bgIcons");
function createIcon() {
  const span = document.createElement("span");
  span.classList.add("icon");
  span.innerText = icons[Math.floor(Math.random()*icons.length)];
  span.style.left = Math.random() * window.innerWidth + "px";
  span.style.animationDuration = (5 + Math.random()*5) + "s";
  bg.appendChild(span);
  setTimeout(() => { span.remove(); }, 10000);
}
setInterval(createIcon, 500);

// Quiz Data
const quizData = [
  {q: "Who is known as the 'God of Cricket'?", options: ["Sourav Ganguly","MS Dhoni","Sachin Tendulkar","Virat Kohli"], answer: 2},
  {q: "In which year did India win its first Cricket World Cup?", options: ["1975","1983","1987","1996"], answer: 1},
  {q: "Who was the captain of India during the 2011 World Cup win?", options: ["Rahul Dravid","MS Dhoni","Virat Kohli","Sourav Ganguly"], answer: 1},
  {q: "Who hit the winning six in the 2011 World Cup final?", options: ["Virat Kohli","MS Dhoni","Yuvraj Singh","Gautam Gambhir"], answer: 1},
  {q: "Who captained India in the 2007 T20 World Cup?", options: ["Rahul Dravid","Sourav Ganguly","MS Dhoni","Virat Kohli"], answer: 2},
  {q: "Which Indian bowler is called the 'Turbanator'?", options: ["Anil Kumble","Harbhajan Singh","Ravichandran Ashwin","Zaheer Khan"], answer: 1},
  {q: "Who was the first Indian to score a century in Test cricket?", options: ["Sachin Tendulkar","Kapil Dev","Lala Amarnath","Sunil Gavaskar"], answer: 2},
  {q: "Who was the first Indian cricketer to score 10,000 runs in Tests?", options: ["Rahul Dravid","Sunil Gavaskar","Sachin Tendulkar","Kapil Dev"], answer: 1},
  {q: "Who was the first Indian to score a double century in ODIs?", options: ["Virender Sehwag","Sachin Tendulkar","Rohit Sharma","MS Dhoni"], answer: 1},
  {q: "Who holds the record for the highest individual ODI score by an Indian?", options: ["Virat Kohli","Rohit Sharma","Sachin Tendulkar","Sehwag"], answer: 1},
  {q: "Which Indian fast bowler was called the 'Sultan of Swing'?", options: ["Zaheer Khan","Kapil Dev","Irfan Pathan","Javagal Srinath"], answer: 2},
  {q: "Who was India’s coach during the 2003 World Cup?", options: ["John Wright","Gary Kirsten","Ravi Shastri","Anil Kumble"], answer: 0},
  {q: "Who was India’s first Test captain?", options: ["C. K. Nayudu","Vijay Hazare","Lala Amarnath","Polly Umrigar"], answer: 0},
  {q: "Which Indian cricketer is nicknamed 'The Wall'?", options: ["Rahul Dravid","VVS Laxman","Anil Kumble","Sachin Tendulkar"], answer: 0},
  {q: "Who is the only Indian batsman to score 100 international centuries?", options: ["Virat Kohli","Sachin Tendulkar","Rahul Dravid","Sunil Gavaskar"], answer: 1},
  {q: "Who was the first Indian to take all 10 wickets in a Test innings?", options: ["Harbhajan Singh","Kapil Dev","Anil Kumble","Jasprit Bumrah"], answer: 2},
  {q: "Who is known as 'Captain Cool'?", options: ["Sourav Ganguly","MS Dhoni","Virat Kohli","Kapil Dev"], answer: 1},
  {q: "Who scored 281 runs against Australia at Eden Gardens in 2001?", options: ["Rahul Dravid","VVS Laxman","Sachin Tendulkar","Virender Sehwag"], answer: 1},
  {q: "Who was the first Indian cricketer to play 200 Test matches?", options: ["Anil Kumble","Sachin Tendulkar","Rahul Dravid","Virat Kohli"], answer: 1},
  {q: "Who was the captain when India won the 1983 World Cup?", options: ["Sunil Gavaskar","Kapil Dev","Mohinder Amarnath","Sourav Ganguly"], answer: 1}
];


const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerBar = document.getElementById("timerBar");
const timeText = document.getElementById("timeText");
const resultBox = document.getElementById("resultBox");
const quizBox = document.getElementById("quizBox");
const formBox = document.getElementById("studentForm");

let current = 0;
let score = 0;
let timer;
let timeLeft;
let studentName = "";

function startQuiz() {
  studentName = document.getElementById("studentName").value;
  const age = document.getElementById("studentAge").value;
  const fav = document.getElementById("favSport").value;

  if(!studentName || !age || !fav){
    alert("Please fill all fields!");
    return;
  }

  formBox.style.display = "none";
  quizBox.style.display = "block";
  loadQuestion();
}

function loadQuestion() {
  if(current >= quizData.length) {
    endQuiz();
    return;
  }

  const q = quizData[current];
  questionEl.innerText = q.q;
  optionsEl.innerHTML = "";

  const letters = ["A","B","C","D"];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerText = `${letters[i]}. ${opt}`;
    btn.onclick = () => checkAnswer(i, btn);
    optionsEl.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 20;
  timerBar.style.width = "0%";
  timeText.innerText = "Time Left: " + timeLeft + "s";

  timer = setInterval(() => {
    timeLeft--;
    timeText.innerText = "Time Left: " + timeLeft + "s";
    let percent = ((20 - timeLeft) / 20) * 100;
    timerBar.style.width = percent + "%";

    if(timeLeft <= 0) {
      clearInterval(timer);
      showCorrect();
      setTimeout(() => { current++; loadQuestion(); }, 2000);
    }
  }, 1000);
}

function checkAnswer(i, btn) {
  clearInterval(timer);
  const q = quizData[current];

  if(i === q.answer) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    showCorrect();
  }

  setTimeout(() => { current++; loadQuestion(); }, 2000);
}

function showCorrect() {
  const q = quizData[current];
  const btns = optionsEl.querySelectorAll("button");
  btns[q.answer].classList.add("correct");
}

function endQuiz() {
  quizBox.style.display = "none";
  resultBox.style.display = "block";
  document.getElementById("showName").innerText = studentName;
  document.getElementById("showScore").innerText = `${score}/${quizData.length}`;
}
