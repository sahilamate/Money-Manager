import React from 'react'
import MoneyManager from './components/MoneyManager/MoneyManager'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <>
    
    <div className="">
      <ToastContainer position="top-center" autoClose={2000} />
      <MoneyManager />
    </div>
    </>
  )
}

export default App
