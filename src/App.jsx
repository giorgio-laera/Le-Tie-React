// import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DefaultLayout from './layouts/DefaultLayout'
import HomePage from './Pages/HomePage'
import ProductsPage from './Pages/ProductPage'
import ProductFilteredPage from './Pages/ProductFilteredPage';
import NotFoundPage from './Pages/NotFoundPage';


function App() {
  // const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route Component={DefaultLayout}>
          <Route path='/' Component={HomePage}></Route>
          <Route path='/products' Component={ProductsPage}></Route>
          <Route path='/products/:category' Component={ProductFilteredPage}></Route>
          <Route path='*' Component={NotFoundPage}></Route>

          
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
