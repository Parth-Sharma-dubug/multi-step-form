/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { createContext ,useState} from "react";

export const PageContext=createContext(null);

export  const PageProvider=(props)=>{
    const [Page,setPage]=useState('/')
    return <PageContext.Provider value={{Page,setPage}}>{props.children}</PageContext.Provider>
}





















