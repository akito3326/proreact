import { Routes, Route } from 'react-router'
import { HomePage } from './Pages/HomePage..jsx'

import './App.css'

function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage></HomePage>}/>
    
      <Route path='checkout' element={ <CheckoutPage></CheckoutPage>}/>
    </Routes>


  )
}

export default App
