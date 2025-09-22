/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { createContext ,useState} from "react";

export const SubsContext=createContext(null);

export  const SubsProvider=(props)=>{
    const [Subs,setSubs]=useState('mo')
    const [Type,setType]=useState('')
    const [PlanPrice,setPlanPrice]=useState(0)
    const [Service,setService]=useState([false,false,false])
    const [TotalBill,setTotalBill]=useState(0)
    return <SubsContext.Provider value={{Subs,Type,PlanPrice,Service,TotalBill,setTotalBill,setService,setPlanPrice,setSubs,setType}}>{props.children}</SubsContext.Provider>
}