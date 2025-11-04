import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductDetail from './components/ProductDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App