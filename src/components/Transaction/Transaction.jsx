import React, { useContext, useState } from 'react'
import './Transaction.css'
import bin from "../../assets/bin.png"
import { MoneyContext } from '../context/MoneyContext'
import { toast } from 'react-toastify'


const Transaction = () => {

  const {transaction, setTransaction} = useContext(MoneyContext)

  const [formData, setFormData] = useState({
    title: "",
    amount: '',
    type: 'Income',
  })

  

  const handleChange = (e) => {
    setFormData({
      ...formData, [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if(!formData.title || !formData.amount) return

    const newTransaction = {
      id: Date.now(), 
      ...formData
    }

    setTransaction([...transaction, newTransaction])

    setFormData({
      title: "",
      amount: "",
      type: "Income"
    })
    console.log(formData)
    toast.success("Added Successfully!!!")
  }

  const deleteHandler = (id) => {
    setTransaction(transaction.filter(item => item.id !== id))
    toast.success('Deleted Successfully!!!')
  }

  return (
    <div className='transaction'>
      <div className='trasaction-left'>
        <form className='money-spend' onSubmit={handleSubmit}>

          <h1>Add Transaction</h1>
          <label htmlFor="title">TITLE</label>
          <input name='title' type="text" value={formData.title} onChange={handleChange} placeholder='TITLE'   />

          <label htmlFor="title">AMOUNT</label>
          <input name='amount' type="number" value={formData.amount} onChange={handleChange} placeholder='AMOUNT'   />

          <label htmlFor="title">TYPE</label>
          <select name="type" id="" value={formData.type} onChange={handleChange} >
            <option value="Income">Income</option>
            <option value="Expenses">Expenses</option>
          </select>

          <button type='submit' >Add</button>
        </form>
      </div>
      <div className='transaction-right'>
        <h1>History</h1>

        <div className='money-details-title'>
          <h2>Title</h2>
          <h2>Amount</h2>
          <h2>Type</h2>
        </div>

        <ul>
            {
              transaction.map((item) => (
                <li key={item.id}>
                  <p>{item.title}</p>
                  <p>{item.amount}</p>
                  <p>{item.type}</p>
                  <button onClick={() => deleteHandler(item.id)}><img src={bin} alt="" /></button>
                </li>
              ))
            }
        </ul>

        
        
      </div>
      
    </div>
  )
}

export default Transaction
