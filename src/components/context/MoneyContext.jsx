import { createContext, useState } from "react";


export const MoneyContext = createContext()

const MoneyProvider = ({children}) => {

    const [transaction, setTransaction] = useState([])

    return (
        <MoneyContext.Provider value = {{transaction, setTransaction}} >
            {children}
        </MoneyContext.Provider>
    )
}

export default MoneyProvider