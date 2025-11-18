let max = 99;
let min = 11;
let num1 = Math.floor(Math.random() * (max - min + 1)) + min;
let num2 = Math.floor(Math.random() * (max - min + 1)) + min;

let numbers = document.getElementById('numbers');
let replyBox = document.getElementById('replyBox');
numbers.textContent = `${num1} × ${num2}`;

let answerBox = document.getElementById('answerBox');
let answer;

// function checkAnswer(){
//     answer = answerBox.value;
//     if (answer == num1*num2){
//         num1 = Math.floor(Math.random() * (max - min + 1)) + min;
//         num2 = Math.floor(Math.random() * (max - min + 1)) + min;
//         numbers.textContent = `${num1} × ${num2}`;
        
//         answerBox.value = "";
//     }
//     else {
//         answerBox.value = ""
//         replyBox.style.display = "unset";
//         replyBox.textContent = `Incorrect!`;
//         setTimeout(function() {
//             replyBox.style.display = "none";
//         }, 1500)
//     }
// }


function checkAnswer(){
    answer = answerBox.value;
    if (answer == num1*num2){
        num1 = Math.floor(Math.random() * (max - min + 1)) + min;
        num2 = Math.floor(Math.random() * (max - min + 1)) + min;
        setTimeout(function(){
          numbers.textContent = `${num1} × ${num2}`;
        }, 800)
        
        
        answerBox.value = ""
        replyBox.classList.add("cVisible");
        replyBox.style.display = "block";
        replyBox.textContent = `Correct!`;
        setTimeout(function() {
            replyBox.style.opacity = "1";
            replyBox.style.backgroundColor = "#4F9D69";
        }, 20)
        setTimeout(function() {
            replyBox.style.opacity = "0";
        }, 800)
        setTimeout(function() {
            replyBox.style.display = "none";
        }, 1000)
    }
    else {
        answerBox.value = ""
        replyBox.classList.add("incVisible");
        replyBox.style.display = "block";
        replyBox.textContent = `Incorrect!`;
        setTimeout(function() {
            replyBox.style.opacity = "1";
            replyBox.style.backgroundColor = "#9B0C0E";
        }, 20)
        setTimeout(function() {
            replyBox.style.opacity = "0";
        }, 1500)
        setTimeout(function() {
            replyBox.style.display = "none";
        }, 1700)
    }
}


document.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    checkAnswer();
  }
});