import { useState, useEffect, useRef } from "react";

export default function QuestionBox({question, nextQuestion, addResult}) {

    const [chosen, setChosen] = useState({index: -1, class:undefined});

    const [progress,setProgress] = useState(3000);

    const answered = useRef(false);

    useEffect(() => {
    const progr = setInterval(() => {
        setProgress(prev => prev - 10);
    }, 10);

    setProgress(3000);

    const nxt = setTimeout( () => {
        if (!answered.current) {
        addResult(question.text,"skipped",undefined,0);
        setChosen({index: -1, class:undefined})
        nextQuestion();
        }
    },3000);

    return () => {
        clearInterval(progr);
        clearTimeout(nxt);
    }

    },[question])


    function checkAnswer(index) {
        answered.current = true;
        if (index === question.right) {

            addResult(question.text,question.answers[index],true,1);

            setChosen({
                index: index,
                class: "correct"
            });
        }

        else {

            addResult(question.text,question.answers[index],false,0);


            setChosen({
                index: index,
                class: "wrong"
            });
        }

        const leftTime = Math.max(progress,0);


       
        setTimeout(() => {
            setChosen({index: -1, class:undefined})
            nextQuestion();
        },Math.min(leftTime,1000));
        
        

            

        
    
    
    
    
    }

    return (

       <div id="quiz">
           <div id="question">
            <progress  className={chosen.index !== -1 ? "answered" : undefined} value={progress} max={3000}/>
            <h2>{question.text}</h2>
            <ul id="answers">
                {question.answers.map(
                    (answer,index) => (<li className="answer">
                    <button className={chosen.index === index ? chosen.class : undefined} onClick={() => {checkAnswer(index)}} disabled={chosen.index !== -1}>{answer}</button>
                </li>)
                )}
            </ul>
            

           </div>
       </div>

    );
}