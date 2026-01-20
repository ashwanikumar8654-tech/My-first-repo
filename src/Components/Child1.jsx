import React, { useContext, useEffect } from 'react'
import { Allfile } from '../Routes/Routes'
import { Link, RouterProvider } from 'react-router-dom'

function Child1() {
    // const user = [
    //   { name: "amit", age: 28, location: "noida", number: 2433232324 },
    //   { name: "sahil", age: 20, location: "delhi", number: 244368742 },
    //   { name: "suresh", age: 15, location: "up", number: 473643 },
    //   { name: "mohit", age: 25, location: "goa", number: 347634 },
    //   { name: "nitin", age: 19, location: "samaypur", number: 656 }
    // ]
      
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