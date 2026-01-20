import React from 'react'
import { Allfile } from '../Routes/Routes'
import { Link } from 'react-router-dom'

function Child3() {
  return (
    <div>
      <h1>Wellocome to CHild3</h1>
      {Allfile.map((res, index) => (
        res.label === "Home" ? (
          <button key={index}><Link to={res.path}>{res.label}</Link></button>
        ) : null
      ))}
    </div>
  )
}

export default Child3