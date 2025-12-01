import React, { createContext, useState , } from 'react'

export const AppContext = createContext()
export const AppContextProvider = ({children}) => {

    const[userData , setUserData] = useState([]);
    let [correct , setCorrect] = useState(1);
    const [index, setIndex] = useState(0);

    

    const requriedValue = {
        userData,
        setUserData,
        correct,
        setCorrect,
        index,
        setIndex
    }
  return (
    <AppContext.Provider value={requriedValue}>
        {children}
    </AppContext.Provider>
  )
}

export default AppContext