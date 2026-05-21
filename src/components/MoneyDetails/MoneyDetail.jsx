import React, { useContext, useEffect } from 'react'
import "./MoneyDetail.css"
import { MoneyContext } from '../context/MoneyContext'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

const MoneyDetail = () => {

  const { transaction, setTransaction } = useContext(MoneyContext)

  const income = transaction
    .filter(item => item.type === "Income")
    .reduce((sum, item) => sum + Number(item.amount), 0)

  const expenses = transaction.filter(item => item.type === "Expenses")
    .reduce((sum, item) => sum + Number(item.amount), 0)

  const balance = income - expenses

  return (
    
    <div className='money-detail'>
      

      <div className="money-card balance">

        <img src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png" alt="" />

        <div className='card-money-details '>
          <h5>Your Balance</h5>
          <p>Rs {balance < 0 ? 0 : balance}</p>
        </div>
      </div>
      <div className="money-card income">

        <img src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png" alt="" />

        <div className='card-money-details'>
          <h5>Your Income</h5>
          <p>Rs {income}</p>
        </div>
      </div>
      <div className="money-card expenses">

        <img src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png" alt="" />

        <div className='card-money-details'>
          <h5>Your Expenses</h5>
          <p>Rs {expenses}</p>
        </div>
      </div>
    </div>
  )
}

export default MoneyDetail
