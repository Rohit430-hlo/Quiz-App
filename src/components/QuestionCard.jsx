import React, { useContext, useEffect, useState } from 'react';
import { Data } from '../assets/Data';
import AppContext from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const QuestionCard = () => {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const { correct, setCorrect } = useContext(AppContext);


  const question = Data[index];

  const clickHandler = () => {
    if (index < Data.length - 1) {
      setIndex(index + 1);
    } 
  };

  const previousHandler = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const chackAns = (ans) => {
    if (question.answer === ans) {
      setCorrect(correct + 1);
    }
    clickHandler();
  };

  const submitHandler = () => {
    navigate('/result');
  };

  useEffect(()=>{
    console.log("bta bhai answer" , correct)
  },[correct])

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-200 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-xl w-full">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Question {index + 1} of {Data.length}
        </h2>

        <h1 className="text-2xl font-bold text-purple-700 mb-6">
          {index + 1}. {question.question}
        </h1>

        <ul className="space-y-3">
          <li
            onClick={() => chackAns(question.option1)}
            className="p-4 bg-gray-100 hover:bg-purple-100 border border-gray-300 rounded-lg cursor-pointer transition"
          >
            {question.option1}
          </li>
          <li
            onClick={() => chackAns(question.option2)}
            className="p-4 bg-gray-100 hover:bg-purple-100 border border-gray-300 rounded-lg cursor-pointer transition"
          >
            {question.option2}
          </li>
          <li
            onClick={() => chackAns(question.option3)}
            className="p-4 bg-gray-100 hover:bg-purple-100 border border-gray-300 rounded-lg cursor-pointer transition"
          >
            {question.option3}
          </li>
          <li
            onClick={() => chackAns(question.option4)}
            className="p-4 bg-gray-100 hover:bg-purple-100 border border-gray-300 rounded-lg cursor-pointer transition"
          >
            {question.option4}
          </li>
        </ul>

        {/* <ul className='space-y-2'>
          {
            [question.option1 , question.option2 , question.option3 , question.option4].map((option , index)=>{
              return(
                <p key={index} onClick={chackAns} className='bg-gray-100 hover:bg-purple-100 border border-gray-300 rounded-lg cursor-pointer p-4'>{option}</p>
              )
            })
          }
        </ul> */}




        <div className="flex justify-between mt-8">

          <button
            onClick={previousHandler}
            className={`px-5 py-2 rounded-md text-white ${
              index === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
            disabled={index === 0}
          >
            Previous
          </button>

          {index < Data.length - 1 ? (
            <button
              onClick={clickHandler}
              className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md"
            >
              Next
            </button>
          ) : (
            <button
              onClick={submitHandler}
              className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md"
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
