import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from './About'
import Contact from './Contact'
import Services from './Services'
import Nopage from './Nopage'
import Home from './Home'

function Header({title, color, background})
{
let x=5
let abc=()=>{console.log('click')}
  return ( <div>Header{x> 13? 'happy': 'sad'}{title}{color}
  {background}
  <button onClick={abc}>Hello</button>
  <button onClick={()=>console.log('Hi')}>Hi</button>
  <Routes>
    <Route path='/about' element={<About/>}/>
    <Route path='/c' element={<Contact/>}/>
    <Route path='/services/:frontend' element={<Services/>}/>
    <Route path='*' element={<Nopage/>}/>
    <Route path='/' element={<Home/>}/>
  </Routes>
  </div>
  )
}

export default Header