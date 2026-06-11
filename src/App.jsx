import { useState, useRef } from "react";

import questionList from "../questions";

import Header from "./components/Header";
import QuestionBox from "./components/QuestionBox";
import Results from "./components/Results";
// import { use } from "react";







function App() {



    const [questions,setQuestions] = useState({
        allQuestions: questionList ,
        currentQuestion: 0,
        quizOver: false
    });

    const result = useRef({
        performance: [],
        correct: 0,
        skipped: 0,
        total: questions.allQuestions.length

    });


    function loadNextQuestion() {
        if (questions.currentQuestion < questions.allQuestions.length - 1) {


            
            

            const nexIndex = questions.currentQuestion + 1;


            setQuestions(
                prevQuestions => ({...prevQuestions, currentQuestion:nexIndex})
            );
        }

        else {  

            
        
            setQuestions(
                prevQuestions => ({...prevQuestions, quizOver:true})
            );

        }
    }


    function makeResult(question,answer,right, score) {

        result.current.performance.push({
            question,
            answer,
            right
        });

        if (right === undefined) {
            result.current.skipped += 1;
        }

        else {
             
            result.current.correct += score;

        }



       
    }


    return (
        <>

            <Header/>
            { !questions.quizOver ? <QuestionBox question={questions.allQuestions[questions.currentQuestion]} nextQuestion={loadNextQuestion} addResult={makeResult}/>
            : <Results result={result}/> }



        </>
    );


}

export default App;
