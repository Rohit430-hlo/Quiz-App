import React, { useContext } from 'react';
import AppContext from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Data } from '../assets/Data';

const ResultPage = () => {
  const navigate = useNavigate();

  const tryHandler = () =>{

    navigate('/')
  }

  const { userData, correct } = useContext(AppContext);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-200 to-blue-100 p-4">
      <div className="bg-white shadow-xl rounded-xl px-10 py-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-purple-700 mb-6">Quiz Result</h1>

        <div className="text-left space-y-4 text-gray-700">
          <p><span className="font-semibold">Name:</span> {userData.Name}</p>
          <p><span className="font-semibold">Admission No.:</span> {userData.Admission_No}</p>
          <p><span className="font-semibold">Email:</span> {userData.Email}</p>
        </div>

        <div className="mt-8">
          <p className="text-xl font-bold text-green-600"> You scored: {correct} / {Data.length}</p>
        </div>

        <div className="mt-6">
          <button 
            onClick={tryHandler}
            className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
