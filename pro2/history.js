const quizData = [
       // ---------------- OLD 20 QUESTIONS ----------------
       {q: "When did India gain independence?", options: ["1945","1947","1950","1952"], answer: 1},
       {q: "Who was the first Emperor of the Maurya dynasty?", options: ["Ashoka","Chandragupta Maurya","Bindusara","Chanakya"], answer: 1},
       {q: "Who was the founder of the Mughal Empire in India?", options: ["Akbar","Humayun","Babur","Aurangzeb"], answer: 2},
       {q: "Who was the first Prime Minister of India?", options: ["Mahatma Gandhi","Jawaharlal Nehru","Sardar Patel","Rajendra Prasad"], answer: 1},
       {q: "Who was the first President of India?", options: ["Rajendra Prasad","S. Radhakrishnan","Zakir Hussain","V.V. Giri"], answer: 0},
       {q: "In which year did the Revolt of 1857 take place?", options: ["1848","1857","1865","1872"], answer: 1},
       {q: "Who was known as the 'Iron Man of India'?", options: ["Mahatma Gandhi","Subhas Chandra Bose","Sardar Patel","Jawaharlal Nehru"], answer: 2},
       {q: "Who was the first woman ruler of Delhi?", options: ["Nur Jahan","Razia Sultana","Indira Gandhi","Ahilyabai Holkar"], answer: 1},
       {q: "Who was known as the 'Father of the Nation'?", options: ["B. R. Ambedkar","Mahatma Gandhi","Subhas Chandra Bose","Bal Gangadhar Tilak"], answer: 1},
       {q: "Who was the last Governor-General of independent India?", options: ["C. Rajagopalachari","Lord Mountbatten","Dr. Rajendra Prasad","Lord Wavell"], answer: 0},
       {q: "Who gave the slogan 'Jai Hind'?", options: ["Bhagat Singh","Mahatma Gandhi","Subhas Chandra Bose","Lal Bahadur Shastri"], answer: 2},
       {q: "In which year was the Jallianwala Bagh Massacre?", options: ["1915","1917","1919","1921"], answer: 2},
       {q: "Who was the founder of the Gupta dynasty?", options: ["Chandragupta I","Samudragupta","Chandragupta II","Skandagupta"], answer: 0},
       {q: "Which Indian king is known as 'The Great'?", options: ["Ashoka","Akbar","Chandragupta Maurya","Samudragupta"], answer: 1},
       {q: "Who led the Dandi March?", options: ["Jawaharlal Nehru","Mahatma Gandhi","Sardar Patel","Bhagat Singh"], answer: 1},
       {q: "Who introduced the Permanent Settlement in Bengal?", options: ["Lord Dalhousie","Lord Cornwallis","Lord Wellesley","Lord Curzon"], answer: 1},
       {q: "Who was the last Mughal Emperor?", options: ["Akbar II","Aurangzeb","Bahadur Shah II","Shah Alam II"], answer: 2},
       {q: "Who wrote the book 'Arthashastra'?", options: ["Chanakya","Kalidasa","Banabhatta","Valmiki"], answer: 0},
       {q: "Who was called 'Netaji'?", options: ["Mahatma Gandhi","Subhas Chandra Bose","Bal Gangadhar Tilak","Lala Lajpat Rai"], answer: 1},
       {q: "When was the Constitution of India adopted?", options: ["1947","1949","1950","1952"], answer: 1},

       // ---------------- NEW 59 QUESTIONS ----------------
       {q: "Who discovered India?", options: ["Vasco da Gama","Columbus","Marco Polo","Alexander"], answer: 0},
       {q: "Where did Vasco da Gama first land in India?", options: ["Goa","Kochi","Calicut","Mumbai"], answer: 2},
       {q: "Who built the Red Fort?", options: ["Akbar","Shah Jahan","Aurangzeb","Jahangir"], answer: 1},
       {q: "Who founded the Mauryan Empire?", options: ["Ashoka","Chandragupta Maurya","Bindusara","Ajatashatru"], answer: 1},
       {q: "Who built the Taj Mahal?", options: ["Shah Jahan","Akbar","Aurangzeb","Humayun"], answer: 0},
       {q: "Who was the first Indian to go to space?", options: ["Kalpana Chawla","Rakesh Sharma","Sunita Williams","Yuri Gagarin"], answer: 1},
       {q: "What is the national animal of India?", options: ["Lion","Tiger","Elephant","Leopard"], answer: 1},
       {q: "What is the national bird of India?", options: ["Sparrow","Crow","Peacock","Eagle"], answer: 2},
       {q: "What is the national flower of India?", options: ["Lily","Rose","Lotus","Sunflower"], answer: 2},
       {q: "What is the national tree of India?", options: ["Neem","Mango","Banayan Tree","Pine"], answer: 2},
       {q: "What is the national fruit of India?", options: ["Apple","Orange","Mango","Banana"], answer: 2},
       {q: "Who wrote the national anthem?", options: ["Rabindranath Tagore","Bankim Chandra","Sarojini Naidu","Subhas Chandra Bose"], answer: 0},
       {q: "Who wrote 'Vande Mataram'?", options: ["Rabindranath Tagore","Bankim Chandra Chatterjee","Sarojini Naidu","Jawaharlal Nehru"], answer: 1},
       {q: "Who founded the Brahmo Samaj?", options: ["Raja Ram Mohan Roy","Ishwar Chandra Vidyasagar","Dayanand Saraswati","Gandhi"], answer: 0},
       {q: "Who founded Arya Samaj?", options: ["Dayanand Saraswati","Raja Ram Mohan Roy","Swami Vivekananda","Guru Nanak"], answer: 0},
       {q: "Who founded the Ramakrishna Mission?", options: ["Ramakrishna Paramhansa","Vivekananda","Tagore","Kabir"], answer: 1},
       {q: "Who was the founder of Sikhism?", options: ["Guru Gobind Singh","Guru Nanak Dev","Guru Arjan","Guru Angad"], answer: 1},
       {q: "Who built Qutub Minar?", options: ["Qutubuddin Aibak","Iltutmish","Alauddin Khilji","Balban"], answer: 0},
       {q: "What is the script of Hindi?", options: ["Tamil","Telugu","Devanagari","Kannada"], answer: 2},
       {q: "Where is India’s Parliament located?", options: ["Delhi","Mumbai","Kolkata","Chennai"], answer: 0},
       {q: "Which is the largest state of India?", options: ["Gujarat","Rajasthan","UP","Madhya Pradesh"], answer: 1},
       {q: "Which is the smallest state of India?", options: ["Goa","Sikkim","Tripura","Nagaland"], answer: 0},
       {q: "Which is the longest river in India?", options: ["Ganga","Yamuna","Godavari","Brahmaputra"], answer: 0},
       {q: "Which is the highest mountain peak in India?", options: ["Kanchenjunga","Everest","Nanda Devi","K2"], answer: 0},
       {q: "Which planet is known as the Red Planet?", options: ["Venus","Mars","Jupiter","Mercury"], answer: 1},
       {q: "Which is the fastest animal?", options: ["Tiger","Cheetah","Leopard","Lion"], answer: 1},
       {q: "How many continents are there?", options: ["5","6","7","8"], answer: 2},
       {q: "What is the capital of India?", options: ["Mumbai","Kolkata","Delhi","Hyderabad"], answer: 2},
       {q: "Which gas do plants absorb?", options: ["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"], answer: 2},
       {q: "Which gas do humans breathe in?", options: ["Hydrogen","Oxygen","Carbon","CO2"], answer: 1},
       {q: "Which is the biggest ocean?", options: ["Atlantic","Indian","Pacific","Arctic"], answer: 2},
       {q: "Which is the largest desert?", options: ["Sahara","Kalahari","Thar","Gobi"], answer: 0},
       {q: "Which country gifted Statue of Liberty to USA?", options: ["Italy","France","Germany","Spain"], answer: 1},
       {q: "Which is the largest planet?", options: ["Earth","Mars","Jupiter","Saturn"], answer: 2},
       {q: "What is H2O?", options: ["Water","Oxygen","Hydrogen","Salt"], answer: 0},
       {q: "Who discovered gravity?", options: ["Einstein","Newton","Galileo","Rutherford"], answer: 1},
       {q: "Who invented the telephone?", options: ["Graham Bell","Edison","Tesla","Newton"], answer: 0},
       {q: "Who invented electricity bulb?", options: ["Newton","Galileo","Edison","Tesla"], answer: 2},
       {q: "Which metal is liquid at room temperature?", options: ["Iron","Mercury","Silver","Gold"], answer: 1},
       {q: "Which vitamin comes from sunlight?", options: ["A","B","C","D"], answer: 3},
       {q: "Which organ pumps blood?", options: ["Kidney","Lungs","Heart","Brain"], answer: 2},
       {q: "Which organ purifies blood?", options: ["Heart","Liver","Kidney","Lungs"], answer: 2},
       {q: "Who was India’s first woman Prime Minister?", options: ["Indira Gandhi","Sarojini Naidu","Pratibha Patil","Sushma Swaraj"], answer: 0},
       {q: "Which city is called Pink City?", options: ["Udaipur","Jodhpur","Jaipur","Ahmedabad"], answer: 2},
       {q: "Which city is called City of Lakes?", options: ["Udaipur","Bhopal","Nainital","Srinagar"], answer: 0},
       {q: "Which festival is festival of lights?", options: ["Holi","Diwali","Eid","Onam"], answer: 1},
       {q: "Which festival is festival of colors?", options: ["Holi","Navratri","Diwali","Eid"], answer: 0},
       {q: "Which is the national game of India?", options: ["Cricket","Hockey","Kabaddi","Football"], answer: 1},
       {q: "Which blood group is universal donor?", options: ["A","B","O-","AB"], answer: 2},
       {q: "Which blood group is universal recipient?", options: ["A","AB+","O+","B"], answer: 1},
       {q: "Which is the biggest bone in the body?", options: ["Skull","Femur","Ribs","Spine"], answer: 1},
       {q: "Which is smallest bone?", options: ["Femur","Stapes","Spine","Nail"], answer: 1},
       {q: "Which animal is called Ship of Desert?", options: ["Camel","Cow","Horse","Goat"], answer: 0},
       {q: "Which device measures temperature?", options: ["Speedometer","Thermometer","Hygrometer","Barometer"], answer: 1},
       {q: "Which device measures speed?", options: ["Speedometer","Thermometer","Odometer","Altimeter"], answer: 0},
       {q: "Which is India's longest river bridge?", options: ["Dhola–Sadiya","Howrah","Bandra-Worli","Vidyasagar"], answer: 0},
       {q: "Which state is called Land of Rising Sun?", options: ["Assam","Arunachal Pradesh","Nagaland","Sikkim"], answer: 1}
];

// ------------ PICK ONLY 25 RANDOM QUESTIONS -------------
const selectedQuestions = quizData
  .sort(() => Math.random() - 0.5)
  .slice(0, 25);


const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerLine = document.getElementById("timerLine");
const timeText = document.getElementById("timeText");
const resultBox = document.getElementById("resultBox");
const quizBox = document.getElementById("quizBox");
const formBox = document.getElementById("studentForm");

let current = 0, score = 0, timer, timeLeft, studentName="", studentSubject="", countdownTimer;

function startQuiz() {
  studentName = document.getElementById("studentName").value;
  const age = document.getElementById("studentAge").value;
  studentSubject = document.getElementById("studentSubject").value;
  if(!studentName || !age || !studentSubject){ 
    alert("Please fill all fields!"); 
    return; 
  }
  formBox.style.display = "none";
  quizBox.style.display = "block";
  loadQuestion();
}

function loadQuestion() {
  if(current >= selectedQuestions.length){ endQuiz(); return; }
  const q = selectedQuestions[current];
  questionEl.innerText = q.q;
  optionsEl.innerHTML = "";
  const letters=["A","B","C","D"];
  q.options.forEach((opt,i)=>{
    const btn=document.createElement("button");
    btn.innerText=`${letters[i]}. ${opt}`;
    btn.onclick=()=>checkAnswer(i,btn);
    optionsEl.appendChild(btn);
  });
  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timeLeft=20;
  timeText.innerText="Time Left: "+timeLeft+"s";
  timerLine.style.width="100%";

  timer=setInterval(()=>{
    timeLeft--;
    timeText.innerText="Time Left: "+timeLeft+"s";
    timerLine.style.width=(timeLeft/20*100)+"%";
    if(timeLeft<=0){
      clearInterval(timer);
      showCorrect();
      setTimeout(()=>{current++;loadQuestion();},2000);
    }
  },1000);
}

function checkAnswer(i,btn){
  clearInterval(timer);
  const q=selectedQuestions[current];
  if(i===q.answer){ btn.classList.add("correct"); score++; }
  else{ btn.classList.add("wrong"); showCorrect(); }
  setTimeout(()=>{ current++; loadQuestion(); },2000);
}

function showCorrect(){
  const q=selectedQuestions[current];
  const btns=optionsEl.querySelectorAll("button");
  btns[q.answer].classList.add("correct");
}

function endQuiz(){
  quizBox.style.display="none";
  resultBox.style.display="block";
  document.getElementById("showName").innerText=studentName;
  document.getElementById("showSubject").innerText=studentSubject;
  document.getElementById("showScore").innerText=`${score}/25`;

  let countdown = 10;
  document.getElementById("autoCountdown").innerText = countdown;

  countdownTimer = setInterval(()=>{
    countdown--;
    document.getElementById("autoCountdown").innerText = countdown;
    if(countdown <= 0){
      clearInterval(countdownTimer);
      restartQuiz();
    }
  },1000);

  document.getElementById("retryBtn").onclick = ()=>{
    clearInterval(countdownTimer);
    restartQuiz();
  }

  document.getElementById("homeBtn").onclick = ()=>{
    clearInterval(countdownTimer);
    window.location.href = "topic.html";
  }
}

function restartQuiz(){
  current=0;
  score=0;
  resultBox.style.display="none";
  formBox.style.display="block";
  studentName = "";
  studentSubject = "";
  document.getElementById("studentName").value="";
  document.getElementById("studentAge").value="";
  document.getElementById("studentSubject").value="";
}
