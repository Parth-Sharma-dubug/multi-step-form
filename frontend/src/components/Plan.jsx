/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import './Plan.css'
import { Link } from 'react-router-dom'
import arcadeimg from '../assets/icon-arcade.svg'
import proimg from '../assets/icon-pro.svg'
import advancedimg from '../assets/icon-advanced.svg'
import { useContext } from 'react'
import { PageContext } from '../context/Page'
import { SubsContext } from '../context/Subscription'
function Plan() {
    const PageState = useContext(PageContext)
    const SubsState = useContext(SubsContext)

    return (

        <div className='Plan-container'>
            <div className="div1">
                <h1>Select your plan</h1>
                <p>You have the option of monthly or yearly biling.</p>
            </div>
            <div className='div2'>
                <div onClick={() => {
                    SubsState.Type === 'Arcade' ? SubsState.setType('') : SubsState.setType('Arcade');
                    SubsState.Type === 'Arcade' ? SubsState.setPlanPrice(0):SubsState.setPlanPrice(9);
                }} style={SubsState.Type === 'Arcade' ? { border: "2px solid blue" } : null}>
                    <div><img src={arcadeimg} alt="" /></div>
                    <div>
                        <h4>Arcade</h4>
                        <p>$9{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</p>
                    </div>
                </div>
                <div onClick={() => {
                    SubsState.Type === 'Advanced' ? SubsState.setType('') : SubsState.setType('Advanced')
                    SubsState.Type === 'Advanced' ? SubsState.setPlanPrice(0):SubsState.setPlanPrice(12);
                    }} style={SubsState.Type === 'Advanced' ? { border: "2px solid blue" } : null}>
                    <div><img src={proimg} alt="" /></div>
                    <div>
                        <h4>Advanced</h4>
                        <p>$12{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</p>
                    </div>
                </div>
                <div onClick={() => {
                    SubsState.Type === 'Pro' ? SubsState.setType('') : SubsState.setType('Pro')
                    SubsState.Type === 'Pro' ? SubsState.setPlanPrice(0):SubsState.setPlanPrice(15);
                    }} style={SubsState.Type === 'Pro' ? { border: "2px solid blue" } : null}>
                    <div><img src={advancedimg} alt="" /></div>
                    <div>
                        <h4>Pro&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</h4>
                        <p>$15{SubsState.Subs==='yr'?"0":null}/{SubsState.Subs}</p>
                    </div>
                </div>
            </div>
            <div className='div3'>
                <span>Monthly</span>
                <label className="switch">
                    <input type="checkbox" onClick={() => { SubsState.setSubs((Subs) => (Subs === 'mo' ? 'yr' : 'mo')) }} />
                    <span className="slider"></span>
                </label>
                <span>Yearly</span>
            </div>
            <div className='div4'>
                <Link to="/"><button onClick={() => {PageState.setPage('/');SubsState.setTotalBill(0)}}>Go Back</button></Link>
                <Link to="/Pick-Choose" onClick={() => PageState.setPage('/Pick-Choose')}><button>Next Step</button></Link>
            </div>
        </div>
    )
}

export default Plan
