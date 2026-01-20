import React from 'react'
import { useSelector } from 'react-redux'

const CustomHook = () => {
      const state = useSelector((state) => state)
  return {
    state,
  }
}

export default CustomHook