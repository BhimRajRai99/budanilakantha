import React from 'react'
import { Link } from 'react-router-dom'

function About() {
    let fruits = ['apple', 'kiwi', 'mango', 'banana', 'orange']
    let products = [
        { id: 1, title: 'A', price: '$1000' },
        { id: 2, title: 'B', price: '$2000' },
        { id: 3, title: 'C', price: '$3000' }
    ]
    return (
        <div>
            About Us
            {fruits.map((a) =>
                <li key={a}>{a}</li>)}
            {products.map((a) =>
                <li key={a.id}>
                    <Link to={`/single/${a.id}`}>
                        {a.title}</Link>
                </li>)}
        </div>
    )
}

export default About