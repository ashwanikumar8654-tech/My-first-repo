import React, { useContext, useEffect } from 'react'
import { Allfile } from '../Routes/Routes'
import { Link, RouterProvider } from 'react-router-dom'

function Child1() {

  return (
    <div>
      <h1>Wellocome to CHild1</h1>
      {Allfile.map((res, index) => (
        res.label === "Home" ? (
          <button key={index}><Link to={res.path}>{res.label}</Link></button>
        ) : null
      ))}
    </div>
  )
}

export default Child1