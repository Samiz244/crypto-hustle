import { useState, useEffect } from 'react'
import CoinInfo from './Components/CoinInfo'
import './App.css'
const API_KEY=import.meta.env.VITE_APP_API_KEY
function App() {
  const[list, setList]= useState(null)
  useEffect(()=>{
     const fetchAllCoinData= async()=>{
      const response= await fetch("https://min-api.cryptocompare.com/data/top/totaltoptiervol?limit=50&tsym=USD&api_key="+ API_KEY)
      const json= await response.json()
      console.log(json)
      setList(json)
     }
      fetchAllCoinData().catch(console.error)
    },[])
    
  return (
    <div className='whole-page'>
       <h1>My Crypto List</h1> 
       {list && console.log(list.Data)}
       
       <ul>
        {list && 
        list.Data.map(data=> data.CoinInfo)
        .filter(coinData=>
          coinData.Algorithm!=="N/A" &&
          coinData.ProofType !=="N/A"
        ).map(coinData=>(<CoinInfo image={coinData.ImageUrl} name={coinData.FullName} symbol={coinData.Name}/>))
        
        }
       </ul>
    </div>
  )
}

export default App
