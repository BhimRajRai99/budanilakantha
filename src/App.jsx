import React from 'react'
import Header from './Header'
import Footer from './Footer'
import Services from './Services'
import './practice.scss'


function App() {
  let practice = (
  <>
    <ul>
      <li>Web Design</li> <li>Figma</li> <li>CSS</li>
    </ul></>
)
let box = <input type='text' name='full name' />
let fullname = (a) => a
let products={id:1, name:'PP', price:'300'}
let box1= {color:'green', background: 'blue'}
  return (
    <div>
      <h3 style={{color:'red', background: 'green'}}>Inline CSS</h3>
      <h1 style={box1}>Internal CSS</h1>
      {products.name}
      {products.price}
      <Header title='Top' color='green' background='red'/>
      <Header title='Buttom'color='blue' background='yellow' />
      {practice}
      <Footer />
      {box}<Services />
      {fullname('JSX-React')}

    </div>
  )
}

export default App