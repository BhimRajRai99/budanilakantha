import React from 'react'
import { useParams } from 'react-router-dom'

function Services() {
  let {frontend}=useParams()
  return (
    <div>Services{frontend}</div>
  )
}

export default Services