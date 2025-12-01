import React, { useContext, useEffect, useState } from 'react'
import { data } from 'react-router-dom';
import AppContext from '../context/AppContext';

const Timmer = () => {
    const[time , setTime]=useState(3);

    const{index , setIndex} = useContext(AppContext)

   useEffect(()=>{
    let timer ;
    if(time === 0){
      {
        setIndex(index+1)
      }
  }if(time>0){

    const timer = setInterval(()=>{
      setTime((e)=>e-1);

    },1000)
  }

    return () => clearInterval(timer)

   },[time])
   
   
  return (
    <div>{time}</div>
  )
}

export default Timmer