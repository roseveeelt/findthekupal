const cards = document.querySelectorAll(".box");

let firstCard = null;
let secondCard = null;
let lock = false;

let pairs = 0;
let score = 0;

let time = 60;
let timer;

const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
let gameStarted = false;

shuffle();

startBtn.addEventListener("click", () => {
  if(gameStarted) return;

  gameStarted = true;
  startBtn.style.display = "none";
  startTimer();
});

cards.forEach(card => {
  card.addEventListener("click", () => {

    if(lock || card === firstCard) return;

    card.classList.add("active");

    if(!firstCard){
      firstCard = card;
      return;
    }

    secondCard = card;
    lock = true;

    let img1 = firstCard.querySelector("img").src;
    let img2 = secondCard.querySelector("img").src;

    if(img1 === img2){

      pairs++;
      score += 100;
      update();

      firstCard = null;
      secondCard = null;
      lock = false;

      if(pairs === 8){
        clearInterval(timer);
        setTimeout(() => {
          alert("ANG GALING MONG KUPAL KA! Score: " + score);
          reset();
        },500);
      }

    } else {

      score = Math.max(0, score - 20);
      update();

      setTimeout(() => {
        firstCard.classList.remove("active");
        secondCard.classList.remove("active");
        firstCard = null;
        secondCard = null;
        lock = false;
      },800);
    }
  });
});

function update(){
  scoreDisplay.textContent = "Score: " + score;
}

function startTimer(){
  timerDisplay.textContent = "Time: " + time;

  timer = setInterval(() => {
    time--;
    timerDisplay.textContent = "Time: " + time;

    if(time <= 0){
      clearInterval(timer);
      alert("TIME UP! Score: " + score);
      reset();
    }
  },1000);
}

function shuffle(){
  let arr = [...cards];
  arr.sort(() => Math.random() - 0.5);
  arr.forEach(c => document.querySelector(".grid-container").appendChild(c));
}



function reset(){
  firstCard = null;
  secondCard = null;
  lock = false;
  pairs = 0;
  score = 0;
  time = 60;

  cards.forEach(c => c.classList.remove("active"));

  update();
  startTimer();
  shuffle();
}