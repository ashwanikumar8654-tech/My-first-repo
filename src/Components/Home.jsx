import React from 'react'
import { Allfile } from '../Routes/Routes'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      {Allfile.map((res,index)=>(
      <button key={index}><Link to={res.path}>{res.label}</Link></button>
      ))}
    </div>
  )
}

export default Home