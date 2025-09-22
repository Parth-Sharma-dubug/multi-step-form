/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-constant-condition */
/* eslint-disable no-empty */
/* eslint-disable no-unused-vars */
// import React from 'react'
import './PickChoose.css'
import { Link } from 'react-router-dom'
import { useContext, useEffect } from 'react'
import { PageContext } from '../context/Page'
import { SubsContext } from '../context/Subscription'
function PickChoose() {
  const PageState = useContext(PageContext)
  const SubsState = useContext(SubsContext)

  const TotalBillCalculation = useEffect(()=>{
    let result=0;
    result+=SubsState.PlanPrice;

    if(SubsState.Service[0])result+=1;
    if(SubsState.Service[1])result+=2;
    if(SubsState.Service[2])result+=2;

    if(SubsState.Subs==='yr')result*=10;

    SubsState.setTotalBill(result);
  },[SubsState.Subs,SubsState.Type,SubsState.PlanPrice,SubsState.Service,SubsState.TotalBill])

  return (
    <div className="pickchoose-container">
      <div className="div1">
        <h1>Pick add-ons</h1>
        <p>Add-ons help enhance your gaming experience</p>
      </div>
      <div className="div2">
        <div className='div21'>
          <input
            type="checkbox"
            onClick={()=>{SubsState.setService(([a,b,c])=>[!a,b,c]);}}
            checked={SubsState.Service[0]}/>
          <div>
            <h4>Online service</h4>
            <p>Access to multiplayer games</p>
          </div>
          <h3>+$1{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</h3>
        </div>
        <div className='div22'>
          <input
            type="checkbox"
            onClick={()=>{SubsState.setService(([a,b,c])=>[a,!b,c]);}}
            checked={SubsState.Service[1]}/>
          <div>
            <h4>Larger storage</h4>
            <p>Extra 1TB of cloud save</p>
          </div>
          <h3>+$2{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</h3>
        </div>
        <div className='div23'>
          <input
            type="checkbox"
            onClick={()=>{SubsState.setService(([a,b,c])=>[a,b,!c]);}}
            checked={SubsState.Service[2]}/>
          <div>
            <h4>Customizable profile</h4>
            <p>custom theme on your profile</p>
          </div>
          <h3>+$2{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</h3>
        </div>
      </div>
      <div className='div3'>
        <Link to="/Plan"><button onClick={() => {PageState.setPage('/Plan');SubsState.setTotalBill(0)}}>Go Back</button></Link>
        <Link to="/Summary"><button onClick={() => {PageState.setPage('/Summary');TotalBillCalculation()}}>Next Step</button></Link>
      </div>
    </div>
  )
}

export default PickChoose
