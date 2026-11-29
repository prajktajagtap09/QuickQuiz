const form = document.querySelector('form');

const correctAnswers = {
    q1: "b",
    q2: "b",
    q3: "a",
    q4: "c",
    q5: "b",
    q6: "c",
    q7: "c",
    q8: "c",
    q9: "b",
    q10: "c"
};

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data =new FormData(form);
    let finalScore = 0;


    for(let [name,value] of data.entries()){
        if(correctAnswers[name]==value)
            finalScore++;
    }

    document.getElementById("answers").textContent = `Your score is ${finalScore} out of 10`;
})