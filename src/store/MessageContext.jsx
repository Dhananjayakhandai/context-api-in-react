import { createContext, useState } from "react";

const MessageContext = createContext("Helooo")

 export default function MessageProvider({children}){
    const [count, setCount] = useState(0)

    console.log(children, '========================')
    return (
        <MessageContext.Provider value={["hiii", count, setCount]}>
        <h1>Message Provider</h1>
        {children}
        </MessageContext.Provider>
      
    )
}


export  {MessageContext}

