
import resultImg from "../assets/quiz-complete.png"

export default function Results({result}) {


    const correctPercent = Math.floor((result.current.correct/result.current.total)*100);
    const skippedPercent = Math.floor((result.current.skipped/result.current.total)*100);
    const wrongPercent = 100 - (correctPercent + skippedPercent);


    return (
        <div id="summary">
            <img src={resultImg} alt="quiz-complete" />
            <h2>Quiz Completed!</h2>
            
            <div id="summary-stats">
                <p> 
                    <span className="number">{skippedPercent}%</span> 
                    <span className="text">Skipped</span>
                </p>
                 <p> 
                    <span className="number">{correctPercent}%</span> 
                    <span className="text">Answered Correctly</span>
                </p>
                 <p> 
                    <span className="number">{wrongPercent}%</span> 
                    <span className="text">Answered Incorrectly</span>
                </p>
            </div>

            
            <ol>
                {
                    result.current.performance.map(
                        (item,index) => 
                            <li>
                                <h3>{index + 1}</h3>
                                <p className="question">{item.question}</p>
                                <p className={"user-answer " + (item.right === undefined ? "skipped" : (item.right === true ? "correct" : "wrong"))}>{item.answer}</p>
                            </li>
                        
                    )
                }
            </ol>
    </div>
);
}