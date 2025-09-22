/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
// import React from 'react'
import {Link} from 'react-router-dom'
import './Summary.css'
import { useContext } from 'react'
import { PageContext } from '../context/Page'
import { SubsContext } from '../context/Subscription'

function Summary() {
  const PageState=useContext(PageContext);
  const SubsState=useContext(SubsContext)

  return (
    <div className="summary-container">
      <h1 className='summary-container-heading'>Finishig up</h1>
      <p className='summary-container-para'>Double-check everything looks OK before confirming.</p>
      <div className='div1'>
        <div className='div11'>
            <div className='div111'>
                <p>{SubsState.Type}({SubsState.Subs==='mo'?"monthly":"yearly"})</p>
                <Link to="/">Change</Link>
            </div>
            <h3>${SubsState.PlanPrice}{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</h3>
        </div>
        <div className='div12'>
            <div className='div121' style={SubsState.Service[0]!==true?{display:"none"}:null}>
                <p>Online service</p>
                <h3>$1{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</h3>
            </div>
            <div className='div122' style={SubsState.Service[1]!==true?{display:"none"}:null}>
                <p>Largest storage</p>
                <h3>$2{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</h3>
            </div>
            <div className='div123' style={SubsState.Service[2]!==true?{display:"none"}:null}>
                <p>Customizable profile</p>
                <h3>$2{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</h3>
            </div>
        </div>
      </div>
      <div className='div2'>
        <p>Total(per month)</p>
        <h3>${SubsState.TotalBill}/{SubsState.Subs}</h3>
      </div>
      <div className='div3'>
        <Link to="/Pick-Choose"><button onClick={()=>{PageState.setPage('/Pick-Choose');SubsState.setTotalBill(0)}}>Go Back</button></Link>
        <Link to="/Thankyou"><button>Next Step</button></Link>
      </div>
    </div>
  )
}

export default Summary
