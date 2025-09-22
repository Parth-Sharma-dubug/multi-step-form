/* eslint-disable no-constant-condition */
/* eslint-disable no-undef */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { useCallback, useState ,useContext } from 'react'
import { PageContext } from './context/Page'
import './App.css'
import Personalinfo from './components/Personalinfo'
import PickChoose from './components/Pick-Choose'
import Plan from './components/Plan'
import Summary from './components/Summary'
import Thankyou from './components/Thankyou'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
const router=createBrowserRouter([
    {
      path:"/",
      element:<Personalinfo/>
    },
    {
      path:"/Pick-Choose",
      element:<PickChoose/>
    },
    {
      path:"/Plan",
      element:<Plan/>
    },
    {
      path:"/Summary",
      element:<Summary />
    },
    {
      path:"/Thankyou",
      element:<Thankyou />
    },
  
  ])

function App() {
  const PageState=useContext(PageContext)

  return (
    <>
      <div className='layout-container'>
            <div className='layout'>
                <div className="div1">
                    <div className="locatordiv" style={PageState.Page==='/'?{color:"white",letterSpacing:"2px"}:null}>
                        <div className='Profile-locator page-locator'>1</div>
                        <div>
                            <p>STEP 1</p>
                            <h4>Your Info</h4>
                        </div>
                    </div>
                    <div className="locatordiv" style={PageState.Page==='/Plan'?{color:"white",letterSpacing:"2px"}:null}>
                        <div className='Plan-locator page-locator'>2</div>
                        <div>
                            <p>STEP 2</p>
                            <h4>Select Plan</h4>
                        </div>
                    </div>
                    <div className="locatordiv" style={PageState.Page==='/Pick-Choose'?{color:"white",letterSpacing:"2px"}:null}>
                        <div className='Add-locator page-locator'>3</div>
                        <div>
                            <p>STEP 3</p>
                            <h4>Add-Ons</h4>
                        </div>
                    </div>
                    <div className="locatordiv" style={PageState.Page==='/Summary'?{color:"white",letterSpacing:"2px"}:null}>
                        <div className='Summary-locator page-locator'>4</div>
                        <div>
                            <p>STEP 4</p>
                            <h4>Summary</h4>
                        </div>
                    </div >
                </div>
                <div className="div2">
                    <RouterProvider router={router}/>
                </div>
            </div>
        </div>
    </>
  )
}

export default App
