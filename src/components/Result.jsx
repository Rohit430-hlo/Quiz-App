import React, { useContext } from 'react'
import AppContext from '../context/AppContext'

const Result = () => {
    const{correct} = useContext(AppContext);
  return (
    <div>{correct} </div>
  )
}

export default Result