import React from 'react'
import Form from './components/Form'
import QuestionCard from './components/QuestionCard'
import { Route , Routes } from 'react-router-dom'
import ResultPage from './pages/ResultPage'

const App = () => {
  return (
    <div>
       <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/quiz" element={<QuestionCard />} />
        <Route path='/result' element={<ResultPage/>}/>
      </Routes>
    </div>
  )
}

export default App