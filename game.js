const { createInterface} = require("readline");
const r1 = createInterface({
    input: process.stdin,
    output: process.stdout,
});

//promise
function ask(query) {
    return new Promise((resolve)=> {
        r1.question(query, resolve);
});
}

//Array of questions 

const questions = [
    {question: "what is your name?",
     answer: "Denis",
    },
{question: "What is the capital of Kenya?",
    options: ["Nairobi","Kisumu","Mombasa"],
    answer: "Nairobi",
}];

//Functions to ask questions 

 async function startQuiz (){
    let score = 0;
    let results = [];
    const startTime = Date.now();

    console.log("===Quiz Started===");
 
for(let i = 0; i < questions.length; i++){
    const q = questions[i];

    console.log(`\nQuestion ${i + 1}: ${q.question}`);

//options
if(q.options){
    q.options.forEach((option, index) => {
        console.log(`${index + 1}. ${option}`);
    });
}
const input = await ask("Your answer:");
let selected = input;

if(q.options){
    selected = q.options[input - 1];
}
const isCorrect = selected === q.answer;

if(isCorrect){
    console.log("Correct!"); 
    score++;
}
else{console.log(`Wrong! The correct answer: ${q.answer}`);
}
results.push({
        question: q.question,
        correct: q.answer,
        userAnswer:selected,
        isCorrect: isCorrect,
    }); 
}

// map result
    const report =results.map((r, i) => {
        return `${i + 1}. ${r.question} - ${r.isCorrect ? "Correct" : "Wrong"}`;
    });
    
 const endTime = Date.now();
 const timeTaken = (endTime - startTime) / 1000;

    console.log("\n===Quiz Report===");
    console.log(report.join("\n"));

console.log("\n===Quiz Ended===");
console.log(`Score: ${score}/${questions.length}`);
console.log(`Time taken: ${timeTaken} seconds`);

r1.close();
 }

//start game
 startQuiz();

 console.log("Program is running...");