import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Landing from './pages/landing'
import Nav from './components/nav'
import Footer from './components/footer'
import Services from './pages/whatweofferpage2'
import ContactPage from "./pages/contactpage";



const App = () => {
  return (
    <BrowserRouter>
    <Nav />
    <Routes>
      <Route path='/' element = {<Landing />}/>
      <Route path='/services' element = {< Services/>}/>
      <Route path='/contact' element = {< ContactPage/>}/>

    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App