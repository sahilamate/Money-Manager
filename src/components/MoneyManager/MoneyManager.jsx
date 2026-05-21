import React, { useContext } from 'react'
import './MoneyManager.css'
import MoneyDetail from '../MoneyDetails/MoneyDetail'
import Transaction from '../Transaction/Transaction'
import { MoneyContext } from '../context/MoneyContext'

const MoneyManager = () => {
 

  return (
    <div className='money-manager'>
      <div className='money-bg-container'>
        <div className="customer-name">
          <h1>Hi, Richard</h1>
          <p>welcome back to your <span>money manager</span></p>
        </div>

        <MoneyDetail />
        <Transaction />
      </div>
    </div>
  )
}

export default MoneyManager
