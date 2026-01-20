import React, { useState } from 'react'
import Context from "./../Context/CreateContext"

function ProvideContext({ children, value }) {
 

  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  )
}

export default ProvideContext