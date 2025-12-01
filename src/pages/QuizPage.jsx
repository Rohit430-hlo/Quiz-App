import React from 'react'
import QuestionCard from '../components/QuestionCard'
import { Data } from '../assets/Data'

const QuizPage = () => {
  return (
    <div>
        <h1>Quiz App</h1>
        {
            Data.map((que , index)=>{
               return(
                <QuestionCard key={index}/>
               )
            })
        }
    </div>
  )
}

export default QuizPage