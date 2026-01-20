import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Allfile } from './Routes'

function MainRoutes() {
    return (
        <Routes>
            {Allfile.map((res)=>(
            <Route path={res.path} element={res.element}/>
            ))}
        </Routes>
    )
}

export default MainRoutes