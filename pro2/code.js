/* ---------------- Quiz Logic ---------------- */
const startBtn = document.getElementById("startBtn");
const userForm = document.getElementById("userForm");
const quiz = document.getElementById("quiz");
const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const answers = document.querySelectorAll(".answer-container");
const timerEl = document.getElementById("timer");
const progress = document.getElementById("progress");
let usernameInput = document.getElementById("username");

/* ---------------- Quiz Questions (TOTAL = 50) ---------------- */
const quizData = [

  {question:"Network Security mainly protects which three aspects?",a:"Speed, Cost, Size",b:"Integrity, Confidentiality, Availability",c:"Hardware, Software, Users",d:"Virus, Worm, Trojan",correct:"b"},
  {question:"Network security protects a network from hackers.",a:"True",b:"False",c:"Sometimes",d:"Never",correct:"a"},
  {question:"Which threat refers to entering a network without permission?",a:"Misuse",b:"Modification",c:"Unauthorized Access",d:"Destruction",correct:"c"},
  {question:"Changing data without permission is called _____.",a:"Modification",b:"Misuse",c:"Destruction",d:"Cyber-attack",correct:"a"},
  {question:"Deleting data permanently is known as?",a:"Misuse",b:"Modification",c:"Unauthorized Access",d:"Destruction",correct:"d"},
  {question:"A ransom attack is an example of _____.",a:"Misuse",b:"Cyber-attack",c:"Modification",d:"Unauthorized access",correct:"b"},
  {question:"Network security is a one-time setup.",a:"True",b:"False",c:"Sometimes",d:"Depends",correct:"b"},
  {question:"Preventing attacks before they happen is called?",a:"Detection",b:"Monitoring",c:"Prevention",d:"Authorization",correct:"c"},
  {question:"Detecting intruders after entry is similar to?",a:"Lock",b:"Fence",c:"Alarm",d:"Key",correct:"c"},
  {question:"Which layer deals with physical devices?",a:"Software",b:"Network",c:"Hardware",d:"Application",correct:"c"},

  {question:"CCTV and biometric scanners are examples of?",a:"Software Security",b:"Network Security",c:"Hardware Security",d:"Data Security",correct:"c"},
  {question:"Antivirus software works at which layer?",a:"Hardware",b:"Software",c:"Physical",d:"Network Access",correct:"b"},
  {question:"Encryption protects data while it is _____.",a:"Stored",b:"Deleted",c:"Processed",d:"In transit",correct:"d"},
  {question:"VPN stands for?",a:"Virtual Private Network",b:"Verified Public Network",c:"Visual Protocol Network",d:"Virtual Protocol Node",correct:"a"},
  {question:"HTTPS indicates _____.",a:"Faster internet",b:"Encrypted connection",c:"Public website",d:"Free access",correct:"b"},
  {question:"CIA Triad stands for Confidentiality, Integrity and _____.",a:"Identification",b:"Authentication",c:"Availability",d:"Authorization",correct:"c"},
  {question:"Confidentiality ensures data is accessed by?",a:"Everyone",b:"Hackers",c:"Authorized users",d:"Guests",correct:"c"},
  {question:"Integrity ensures data is?",a:"Hidden",b:"Accurate",c:"Fast",d:"Encrypted",correct:"b"},
  {question:"Availability ensures resources are?",a:"Hidden",b:"Encrypted",c:"Accessible",d:"Deleted",correct:"c"},
  {question:"Hashing is mainly used to ensure?",a:"Confidentiality",b:"Availability",c:"Integrity",d:"Authorization",correct:"c"},

  {question:"Digital signatures provide which service?",a:"Confidentiality only",b:"Integrity only",c:"Authentication only",d:"Authentication, Integrity, Non-repudiation",correct:"d"},
  {question:"Non-repudiation means?",a:"Data secrecy",b:"Sender cannot deny action",c:"Data accuracy",d:"System uptime",correct:"b"},
  {question:"Which attack only listens and does not modify data?",a:"Active attack",b:"Passive attack",c:"DoS",d:"Replay",correct:"b"},
  {question:"Sniffing is a type of?",a:"Active attack",b:"Physical attack",c:"Passive attack",d:"Insider attack",correct:"c"},
  {question:"Which attack modifies or destroys data?",a:"Passive",b:"Monitoring",c:"Active",d:"Scanning",correct:"c"},
  {question:"DoS attack mainly targets?",a:"Integrity",b:"Confidentiality",c:"Availability",d:"Authentication",correct:"c"},
  {question:"Malware stands for?",a:"Malicious Hardware",b:"Malicious Software",c:"Managed Software",d:"Manual Attack",correct:"b"},
  {question:"Which malware spreads automatically without a host file?",a:"Virus",b:"Trojan",c:"Worm",d:"Spyware",correct:"c"},
  {question:"A Trojan appears as?",a:"Virus",b:"Useful software",c:"Firewall",d:"Patch",correct:"b"},
  {question:"Ransomware does what?",a:"Deletes antivirus",b:"Spies on users",c:"Locks files for money",d:"Improves speed",correct:"c"},

  {question:"Phishing uses?",a:"Firewalls",b:"Fake emails",c:"Antivirus",d:"VPN",correct:"b"},
  {question:"MITM attack places hacker?",a:"Before sender",b:"After receiver",c:"Between sender and receiver",d:"Inside firewall",correct:"c"},
  {question:"DDoS uses?",a:"One computer",b:"Two computers",c:"Multiple infected systems",d:"Firewall",correct:"c"},
  {question:"SQL Injection targets?",a:"Network cables",b:"Databases",c:"Hardware",d:"Emails",correct:"b"},
  {question:"Human error is considered?",a:"Strongest link",b:"Optional risk",c:"Weakest link",d:"No risk",correct:"c"},
  {question:"Zero-Trust model means?",a:"Trust everyone",b:"Trust insiders",c:"Never trust, always verify",d:"Trust firewall",correct:"c"},
  {question:"Defense-in-Depth uses?",a:"Single security layer",b:"Multiple security layers",c:"No security",d:"Only firewall",correct:"b"},
  {question:"Which model uses multiple layers like an onion?",a:"Zero-Trust",b:"CIA Triad",c:"OSI Model",d:"Defense-in-Depth",correct:"d"},
  {question:"Which attack records valid data and sends it later?",a:"Masquerade",b:"Replay",c:"Sniffing",d:"Phishing",correct:"b"},
  {question:"Biometrics is mainly used for?",a:"Authorization",b:"Availability",c:"Authentication",d:"Integrity",correct:"c"}

];

/* ---------------- State variables ---------------- */
const progresssColors = ["#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899"];
let colorIndex = 0;
let currentQ=0, score=0, timeLeft=20, timer, colorTimer;
const progressColors = ["#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899"];
let selectedQuestions = [];

/* ---------------- Background color cycle ---------------- */
function cycleBackground() {
  document.body.style.transition = "background 1.5s ease";
  document.body.style.background = progresssColors[colorIndex];
  colorIndex = (colorIndex + 1) % progresssColors.length;
}
setInterval(cycleBackground, 3000);
cycleBackground();

/* ---------------- Shuffle utility ---------------- */
function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

/* ---------------- Start Quiz ---------------- */
startBtn.addEventListener("click", () => {
  if (usernameInput.value.trim() === "") { alert("Enter your name"); return; }
  userForm.classList.add("hidden");
  quiz.classList.remove("hidden");
  selectedQuestions = shuffleArray([...quizData]).slice(0, 50);
  currentQ = 0; score = 0;
  loadQuiz();
});

function loadQuiz(){
  clearInterval(timer);
  clearInterval(colorTimer);
  timeLeft=25;
  progress.style.width="0%";
  startTimer();

  const data = selectedQuestions[currentQ];
  questionEl.textContent = `Q${currentQ+1}. ${data.question}`;
  a_text.textContent=data.a;
  b_text.textContent=data.b;
  c_text.textContent=data.c;
  d_text.textContent=data.d;

  answers.forEach(a=>{
    a.style.background="white";
    a.style.color="black";
  });
}

function startTimer(){
  let elapsed = 0;
  timer=setInterval(()=>{
    timeLeft--;
    elapsed++;
    timerEl.textContent=`Time Left: ${timeLeft}s`;
    progress.style.width=(elapsed/25*100)+"%";
    if(timeLeft<=0){
      clearInterval(timer);
      clearInterval(colorTimer);
      showCorrectAnswer();
      setTimeout(nextQuestion,1000);
    }
  },1000);

  colorTimer=setInterval(()=>{
    progress.style.background = progressColors[Math.floor(Math.random()*progressColors.length)];
  },500);
}

answers.forEach(ans=>{
  ans.addEventListener("click",()=>{
    clearInterval(timer);
    clearInterval(colorTimer);
    if(ans.dataset.option===selectedQuestions[currentQ].correct){
      ans.style.background="green";
      ans.style.color="white";
      score++;
    } else {
      ans.style.background="red";
      ans.style.color="white";
      showCorrectAnswer();
    }
    setTimeout(nextQuestion,1000);
  });
});

function showCorrectAnswer(){
  const correctOpt = selectedQuestions[currentQ].correct;
  answers.forEach(a=>{
    if(a.dataset.option===correctOpt){
      a.style.background="green";
      a.style.color="white";
    }
  });
}

function nextQuestion(){
  currentQ++;
  if(currentQ < selectedQuestions.length){
    loadQuiz();
  } else {
    let countdown = 10;
    quiz.innerHTML = `
      <h2>Quiz Completed!</h2>
      <p>👤 Name: <b>${usernameInput.value}</b></p>
      <p>✅ Your Score: ${score}/${selectedQuestions.length}</p>
      <p>⏳ Quiz will restart automatically in <span id="countdown">${countdown}</span> seconds...</p>
      <button id="retryBtn">🔄 Retry Now</button>
      <button id="homeBtn">🏠 Home</button>
    `;
    const countdownEl = document.getElementById("countdown");
    let autoRestart = setInterval(() => {
      countdown--;
      countdownEl.textContent = countdown;
      if(countdown <= 0){
        clearInterval(autoRestart);
        window.location.href = "code.html";
      }
    }, 1000);

    document.getElementById("retryBtn").addEventListener("click", () => {
      clearInterval(autoRestart);
      window.location.href = "code.html";
    });

    document.getElementById("homeBtn").addEventListener("click", () => {
      clearInterval(autoRestart);
      window.location.href = "topic.html";
    });
  }
}

/* ---------------- Background coding icons animation ---------------- */
const icons = ["💻","👨‍💻","👩‍💻","🖥️","📱","⚡","🔧","⌨️","🧑‍💻","📟","❤️"];
const bgIcons = document.getElementById("bgIcons");

function createIcon() {
  const icon = document.createElement("div");
  icon.classList.add("icon");
  icon.innerText = icons[Math.floor(Math.random() * icons.length)];
  icon.style.left = Math.random() * 100 + "vw";
  icon.style.fontSize = (20 + Math.random() * 40) + "px";
  icon.style.animationDuration = (5 + Math.random() * 10) + "s";
  bgIcons.appendChild(icon);
  setTimeout(() => { icon.remove(); }, 15000);
}
setInterval(createIcon, 700);