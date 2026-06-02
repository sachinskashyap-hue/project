const Questions = [
  {
    ques: "HTML stands for",
    a: "hyper text markup language",
    b: "hyper text mark language",
    c: "hyper text marks language",
    d: "hyper text mark language",
    correct: "a",
  },
  {
    ques: "which one of the following is not a sematic tag",
    a: "footer",
    b: "div",
    c: "header",
    d: "nav",
    correct: "b",
  },
  {
    ques: "Largest heading in HTML5",
    a: "h2",
    b: "h5",
    c: "h6",
    d: "h1",
    correct: "d",
  },
  {
    ques: "Which one of the following in block element",
    a: "del",
    b: "span",
    c: "div",
    d: "mark",
    correct: "c",
  },
];
console.log(Questions[0]);

let ques = document.getElementById("ques")
let options = document.querySelectorAll(".options")

let index = 0;
let right = 0; wrong =0;
function loadQuestion() {

  if(index==Questions.length)
  {
    endQuiz()
  }
  reset()
  ques.innerHTML = Questions[index].ques
  options[0].nextElementSibling.innerHTML = Questions[index].a
  options[1].nextElementSibling.innerHTML = Questions[index].b
  options[2].nextElementSibling.innerHTML = Questions[index].c
  options[3].nextElementSibling.innerHTML = Questions[index].d

}

loadQuestion()

function getAnswer() {

  options.forEach(function (input) {
    if (input.checked) {
      ans = input.value
    }

  })
  return ans
}

function reset() {
  options.forEach(function (input) {
    input.checked = false
  })
}

function submitQuiz() {
 let ans= getAnswer()
 console.log(`your ans :${ans}`)
 console.log(`right ans :${Questions[index].correct}`)
 if(ans==Questions[index].correct){
    ++right
 }else{
   ++wrong
 }
  ++index
  loadQuestion()

}

function endQuiz()
{
  document.querySelectora(".inner")
  .innerHtml=` <h3>Thanks for playing quiz</h3>
  
  <div>right answer:${right}</div>
  <div>wrong answer:${wrong}</div>
R`
}
