import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [obj, setobj] = useState({})
  const [array, setarray] = useState([])
  const [formAmount, setformAmount] = useState(0)
  const [formCurrency, setformCurrency] = useState("usd")
  const [toAmount, settoAmount] = useState(0)
  const [toCurrency, settoCurrency] = useState("inr")
  const [active, setActive] = useState(true)
  useEffect(() => {
    if (active) {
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
    if (!active) {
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
    <div className='h-full w-full fixed top-0 left-0 flex flex-col overflow-hidden text-left'>
      <header className=' bg-white w-full px-9 lg:px-40 border-b border-slate-300 '>
        <div className='flex py-2'>
          <img src="/exchango-icon.svg" alt="logo" className='lg:size-16 size-12' />
          <div className='font-serif font-medium text-green-900 lg:text-5xl md:text-4xl border-black border-l-2 pl-1 text-3xl my-auto'>
            Exchango
          </div>
        </div>
        <div className='flex items-center border-t py-1'>
          <div className='bg-green-700 size-2 rounded'></div>
          <div className='font-serif font-medium text-green-700 pl-1'>
            Live
          </div>
        </div>
      </header>
      <div className='overflow-auto '>
        <div className='px-9 lg:px-40 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:w-full'>
          <div className='font-serif font-medium text-2xl my-2'>
            Real-Time Currency Exchange & Rate Comparison
          </div>
          <div className='my-2'>
            High-frequency spot matrix, institutional zero-spread routing, and automated multi-currency cross arbitrage.
          </div>
          <div className='lg:flex justify-between'>
            <div className='bg-white w-full rounded-xl border border-slate-300 p-5 my-4 lg:w-7/12'>
              <div className='font-medium'>
                ORDER ROUTER CONFIGURATION
              </div>
              <div className='flex gap-3 items-center overflow-x-auto'>
                <p className='hidden md:inline my-3  font-medium'>QUICK PRESET:</p>
                <div onClick={(e) => active ? setformAmount(e.target.innerText) : settoAmount(e.target.innerText)} className='flex gap-3 my-3'>
                  <button className='bg-slate-200 focus:bg-green-700 focus:font-medium focus:text-white hover:text-white p-1 hover:bg-green-700 rounded-lg'>100</button>
                  <button className='bg-slate-200 focus:bg-green-700 focus:font-medium focus:text-white hover:text-white p-1 hover:bg-green-700 rounded-lg'>500</button>
                  <button className='bg-slate-200 focus:bg-green-700 focus:font-medium focus:text-white hover:text-white p-1 hover:bg-green-700 rounded-lg'>1000</button>
                  <button className='bg-slate-200 focus:bg-green-700 focus:font-medium focus:text-white hover:text-white p-1 hover:bg-green-700 rounded-lg'>2500</button>
                  <button className='bg-slate-200 focus:bg-green-700 focus:font-medium focus:text-white hover:text-white p-1 hover:bg-green-700 rounded-lg'>5000</button>
                  <button className='bg-slate-200 focus:bg-green-700 focus:font-medium focus:text-white hover:text-white p-1 hover:bg-green-700 rounded-lg'>10000</button>
                </div>
              </div>
              <div className='bg-slate-200 p-5 rounded-xl border border-slate-300 ' onClick={() => { setActive(true) }}>
                <div className='font-bold text-sm h-fit'>
                  {active ? 'YOU SEND' : 'RECIPIENT RECEIVES (EST.)'}
                </div>
                <div className='flex justify-between'>
                  <input className={`bg-slate-200 w-3/5 font-medium text-3xl ${active && 'text-green-700'}`} type="number"
                    onChange={(e) => { setformAmount(e.target.value) }}
                    value={formAmount}
                  />
                  <select className='p-1 border border-slate-300 rounded-lg font-bold ' onChange={(e) => { setformCurrency(e.target.value.toLowerCase()) }}>
                    <option value="">{formCurrency.toUpperCase()}</option>
                    {
                      array.map((e) => <option key={e}>{e.toUpperCase()}</option>)
                    }
                  </select>
                </div>
              </div>
              <div className='flex justify-center h-3 items-center'>
                <button className='border border-slate-300 z-10 bg-white text-green-700 p-2  rounded-full text-xl font-bold font-serif' onClick={() => {
                  var a = formCurrency
                  setformCurrency(toCurrency)
                  settoCurrency(a)
                }}>
                  SWAP
                </button>
              </div>
              <div className='bg-slate-200 p-5 rounded-xl border border-slate-300' onClick={() => { setActive(false) }}>
                <div className='font-bold text-sm h-fit'>
                  {!active ? 'YOU SEND' : 'RECIPIENT RECEIVES (EST.)'}
                </div>
                <div className=' flex justify-between'>
                  <input className={`bg-slate-200 w-3/5 font-medium text-3xl ${!active && 'text-green-700'}`} type="number"
                    onChange={(e) => { settoAmount(e.target.value) }}
                    value={toAmount}
                  />
                  <select className='p-1 border border-slate-300 rounded-lg font-bold ' onChange={(e) => { settoCurrency(e.target.value.toLowerCase()) }}>
                    <option value="">{toCurrency.toUpperCase()}</option>
                    {
                      array.map((e) => <option key={e}>{e.toUpperCase()}</option>)
                    }
                  </select>
                </div>
              </div>
              <div className='bg-slate-200 p-5 rounded-xl border border-slate-300 my-3'>
                <div className='flex justify-between'>
                  <div>Real-Time Rate</div>
                  <div className='font-medium'>
                    {`1 ${formCurrency.toUpperCase()} = ${active && obj[toCurrency] != 1 ? (obj[toCurrency])?.toFixed(3) : (obj[toCurrency] / obj[formCurrency])?.toFixed(3)} ${toCurrency.toUpperCase()}`}
                  </div>
                </div>
                <div className='flex justify-between'>
                  <div>Inverted Cross Rate</div>
                  <div className='font-medium'>
                    {`1 ${toCurrency.toUpperCase()} = ${active || obj[formCurrency] == 1 ? (obj[formCurrency] / obj[toCurrency])?.toFixed(3) : (obj[formCurrency])?.toFixed(3)} ${formCurrency.toUpperCase()}`}
                  </div>
                </div>
              </div>
            </div>
            <div className=' lg:w-2/5'>
              <div className='bg-white w-full rounded-xl border border-slate-300 p-5 my-4'>
                <div className='flex justify-between'>
                  <div className='font-medium'>GLOBAL PARITY BASKET</div>
                  <div className='font-medium text-green-700 bg-green-100 p-1 rounded-lg flex gap-2'>
                    <div className='hidden md:inline'>Base:</div>
                    <div>
                      {active ? Number(formAmount).toFixed(4) + " " + formCurrency.toUpperCase() : Number(toAmount).toFixed(4) + " " + toCurrency.toUpperCase()}
                    </div>
                  </div>
                </div>
                <div className='text-2xl font-medium'>Simultaneous Cross Exposure</div>
                <div className='flex justify-between my-3 border-b pb-2 border-slate-300'>
                  <div className='font-medium'>CURRENCY</div>
                  <div className='font-medium flex gap-1'>
                    <div className='hidden md:inline'>EXCHANGE</div>
                    <div >RATE</div>
                  </div>
                  <div className='font-medium flex gap-1'>
                    <div className='hidden md:inline'>CONVERTED</div>
                    <div >VALUE</div>
                  </div>
                </div>
                <div className='flex justify-between my-3 border-b pb-2 border-slate-300'>
                  <div className='font-bold'>EUR</div>
                  <div>{obj['eur']?.toFixed(4)}</div>
                  <div>{(obj['eur'] * Number(active ? formAmount : toAmount)).toFixed(2)}</div>
                </div>
                <div className='flex justify-between my-3 border-b pb-2 border-slate-300'>
                  <div className='font-bold'>GPB</div>
                  <div>{obj['gbp']?.toFixed(4)}</div>
                  <div>{(obj['gbp'] * Number(active ? formAmount : toAmount)).toFixed(2)}</div>
                </div>
                <div className='flex justify-between my-3 border-b pb-2 border-slate-300'>
                  <div className='font-bold'>JPY</div>
                  <div>{obj['jpy']?.toFixed(4)}</div>
                  <div>{(obj['jpy'] * Number(active ? formAmount : toAmount)).toFixed(2)}</div>
                </div>
                <div className='flex justify-between my-3 border-b pb-2 border-slate-300'>
                  <div className='font-bold'>CHF</div>
                  <div>{obj['chf']?.toFixed(4)}</div>
                  <div>{(obj['chf'] * Number(active ? formAmount : toAmount)).toFixed(2)}</div>
                </div>
                <div className='flex justify-between'>
                  <div className='font-bold'>CAD</div>
                  <div>{obj['cad']?.toFixed(4)}</div>
                  <div>{(obj['cad'] * Number(active ? formAmount : toAmount)).toFixed(2)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer className='bg-white px-9  lg:px-40 py-2 border-t  lg:absolute lg:bottom-0 lg:w-full  border-slate-300'>
          <div className='flex justify-between items-center my-2'>
            <div className='lg:flex items-center'>
              <div className='text-2xl font-serif font-medium text-green-900 lg:text-4xl md:text-3xl'>Exchango</div>
              <div className='hidden lg:inline lg:ml-3'>
                Institutional precision currency telemetry and global swap execution engine.
              </div>
            </div>
            <div>© 2026 RateFlow Systems</div>
          </div>
          <div className='my-2 lg:hidden'>
            Institutional precision currency telemetry and global swap execution engine.
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
