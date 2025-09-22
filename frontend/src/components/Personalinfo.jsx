/* eslint-disable no-unused-vars */
import {Link} from 'react-router-dom'
import React from 'react'
import './Personalinfo.css'
import { useContext } from 'react'
import { PageContext } from '../context/Page'
function Personalinfo() {
  const PageState=useContext(PageContext)
  return (
    <div className='personalinfo-container'>
      <div className='div1'>
        <h1>Personal Info</h1>
        <p>Please provide your name, email address, and phone number.</p>
      </div>
      <form className='form'>
        <label htmlFor="name">Name</label><br />
        <input type="text" name="name" id="name" placeholder="e.g. Parth Sharma"/><br /><br />
        <label htmlFor="email">Email</label><br />
        <input type="email" name="email" id="email" placeholder="e.g. jiparthsharmaji@gmail.com"/><br /><br />
        <label htmlFor="number">Phone Number</label><br />
        <input type="number" name="number" id="number" placeholder='e.g. 9144880066' />
      </form>
      <Link to="/Plan"><button onClick={()=>PageState.setPage('/Plan')}>Next Step</button> </Link>
      
    </div>
  )
}

export default Personalinfo
