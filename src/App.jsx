import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [obj, setobj] = useState({})
  const [array, setarray] = useState([])
  const [formAmount, setformAmount] = useState(0)
  const [formCurrency, setformCurrency] = useState("usd")
  const [toAmount, settoAmount] = useState(0)
  const [toCurrency, settoCurrency] = useState("inr")
  const [formstate, setFormstate] = useState(true)
  const [tostate, setTostate] = useState(true)
  useEffect(() => {
    if (formstate) {
      console.log('in');
      fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${formCurrency}.json`)
        .then((res) => res.json())
        .then((res) => {
          setobj(res[formCurrency])
          settoAmount((res[formCurrency][toCurrency] * formAmount))
          setarray(Object.keys(res[formCurrency]))
        })
    }
  }, [formCurrency, formAmount])
  useEffect(() => {
    if (tostate) {
      console.log('in');
      fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${toCurrency}.json`)
        .then((res) => res.json())
        .then((res) => {
          setobj(res[toCurrency])
          setformAmount((res[toCurrency][formCurrency] * toAmount))
          setarray(Object.keys(res[toCurrency]))
        })
    }
  }, [toCurrency, toAmount])
  return (
    <>
      <div className='inline-flex bg-white p-2 text-4xl rounded-2xl mt-16' onClick={() => {
        setFormstate(true)
        setTostate(false)
      }}>
        <h1 className='bg-yellow-400 p-4 rounded-2xl border-2 border-black'>{formCurrency.toUpperCase()}</h1>
        <input className='bg-yellow-200 p-4 rounded-2xl border-2 border-black ml-3 w-72' type="number"
          onChange={(e) => { setformAmount(e.target.value) }}
          value={formAmount}
        />
        <select className='p-4 rounded-2xl bg-sky-300 border-2 border-black ml-3' onChange={(e) => { setformCurrency(e.target.value.toLowerCase()) }}>
          {
            array.map((e) => <option>{e.toUpperCase()}</option>)
          }
        </select>
      </div>
      <br />
      <h1 className='inline-block bg-white p-4 text-3xl rounded-2xl my-3'>TO</h1>
      <br />
      <div className='inline-flex bg-white p-2 text-4xl rounded-2xl' onClick={() => {
        setFormstate(false)
        setTostate(true)
      }}>
        <h1 className='bg-yellow-400 p-4 rounded-2xl border-2 border-black'>{toCurrency.toUpperCase()}</h1>
        <input className='bg-yellow-200 p-4 rounded-2xl border-2 border-black ml-3 w-72' type="number"
          onChange={(e) => { settoAmount(e.target.value) }}
          value={toAmount}
        />
        <select className='p-4 rounded-2xl bg-sky-300 border-2 border-black ml-3' onChange={(e) => {
          settoCurrency(e.target.value.toLowerCase())
        }}>
          {
            array.map((e) => <option>{e.toUpperCase()}</option>)
          }
        </select>
      </div>
    </>
  )
}

export default App
