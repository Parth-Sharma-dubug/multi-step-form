/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { PageProvider } from './context/Page.jsx'
import { SubsProvider } from './context/Subscription.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(

  <React.StrictMode>
    <SubsProvider>
    <PageProvider>
    <App/>
    </PageProvider>
    </SubsProvider>
  </React.StrictMode>
)
