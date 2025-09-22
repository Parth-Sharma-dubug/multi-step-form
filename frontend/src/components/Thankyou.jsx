/* eslint-disable no-unused-vars */
import React from 'react'
import './Thankyou.css'
import tickImg from '../assets/icon-thank-you.svg'
function Thankyou() {
  return (
    <div className='thankyou-container'>
      <div className='thankyou-img'>
        <img src={tickImg} alt="img"/>
      </div>
      <h1 className='thankyou-heading'>Thank You!</h1>
      <p className='thankyou-para'>Thanks for confirming your subscription! We hope you have <br /> fun using our platform. If you ever need support, please feel <br />free to email us at <i>support@jiparthsharmaji@gmail.com</i></p>
    </div>
  )
}

export default Thankyou
