// Create a Math question
// Math question will have a random generated
// Question Type Multiplicatin question  with random number range 1-10
// Answer will be the product of the random number range and the random number range
// User will have to answer question
// On submit  answer answer will be compared with random generated answer
// If answer will be correct than score will be incremented
// If answer will be wrong than score will be decremented
const questionEl = document.getElementById("question");
const scoreEl = document.getElementById("score");
const questionFormEl = document.getElementById("questionForm");

let finalAnswer;
let score = localStorage.getItem("score");


const generateNumber = (min, max) =>{
     return Math.floor(Math.random() * (max - min + 1)) + min;;
}

const generateQuestion = () =>{
    const randomNumber1 = generateNumber(1 , 19);
    const randomNumber2 = generateNumber(1 , 19);
    const questionType = generateNumber(1 , 4);
    
    let question;
    let answer;

    let number1;
    let number2;
    if(randomNumber1 > randomNumber2 && questionType > 2){
      number1 = randomNumber1;
      number2 = randomNumber2;
    }else{
      number1 = randomNumber2;
      number2 = randomNumber1;
    }

    switch(questionType){
      case 1:
      question = `Q. What is ${number1} multiply by ${number2} ?`;
      answer = number1 * number2;
      break;
      case 2:
        question = `Q. What is ${number1} added to ${number2} ?`;
        answer = number1 * number2;
      break;
      case 3:
        question = `Q. What is ${number1} subtracted to ${number2} ?`;
        answer = number1 * number2;
      break;
      case 4:
        question = `Q. What is ${number1} divided by ${number2} ?`;
        answer = number1 * number2;
      break;
    }
    return {question, answer}
}
const showQuestion = () =>{
    const {question, answer} = generateQuestion();
    questionEl.innerText = question
    scoreEl.innerText = score;
    finalAnswer = answer;


}
showQuestion();
const checkAnswer = (event) => {
     event.preventDefault(); 
    const formData = new FormData(questionFormEl);

  const userAnswer = +formData.get("answer");

  if (userAnswer === finalAnswer) {
    score ++;
    Toastify({
      text: `Your are Correct! and your score is ${score}`,
      gravity: "bottom",
      position: "center",
      style: {
        fontSize: "1.5rem",
        background: "linear-gradient(to right, #00b09b, #96c93d)",
      },
    }).showToast();
    
  } else {
    score --;
     Toastify({
  text: `You are wrong and your score is ${score}`,
  gravity: "bottom",
  position: "center",
  style: {
    fontSize: "1.5rem", 
    background: "linear-gradient(to right, #d84b20ff, #c32525ff)",
  },
}).showToast();
  }
  scoreEl.innerText = score;
  localStorage.setItem("score", score);
 event.target.reset();
  showQuestion();
  
};
