

import { Suspense } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import PricingOption from './components/PricingOption'
import ChartBar from './components/ChartBar'
// import axios from 'axios'
import MerksChart from './components/MerksChart'



const PricingPromise =  fetch('pricing.json').then(res => res.json())
const marksPromise = fetch('/marksData.json').then(res => res.json());
console.log(marksPromise)

function App() {


  return (
    <>
     <header>
<Navbar></Navbar>
     </header>
     <main>
<Suspense fallback = {<span className="loading loading-spinner loading-xl"></span>}>
  <PricingOption PricingPromise={PricingPromise}></PricingOption>
</Suspense>

<Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
  <MerksChart marksPromise={marksPromise}></MerksChart>
</Suspense>
<ChartBar></ChartBar>
     </main>
     <footer>

     </footer>
    </>
  )
}

export default App
