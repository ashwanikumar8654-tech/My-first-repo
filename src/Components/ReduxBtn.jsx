import React, { useReducer } from 'react'
import { Decreament, Increament } from '../Redux/Actions/CounterAction'
import { useDispatch, useSelector } from 'react-redux'
import { GetAllData } from '../Redux/Actions/UserAction'

function ReduxBtn() {

  // const initialState= {
  //     count: 1,
  // }
  // const reducer = (state,action)=>{
  //     switch(action.type){
  //         case "INCREAMENT":
  //             return{
  //                 count: state.count+1
  //             }
  //         case "DECREAMENT":
  //             return{
  //                 count: state.count-1
  //             }
  //         case "SHOWUSERS":
  //             return{

  //             }
  //         default:
  //             return state;
  //     }
  // }

  // const [state, dispatch] = ReduxBtn(reducer, initialState)
  // console.log(state.count)

  const dispatch = useDispatch()

  const state = useSelector((state) => state)
  // const isDisabled = 
  return (
    <>
      <h1>{state.CounterReducer.count}</h1>
      <p>{JSON.stringify(state.UserReducer.users)}</p>
      <button onClick={() => dispatch(Decreament())} disabled={state.CounterReducer.count <= 1} >-</button>
      <button onClick={() => dispatch(Increament())} >+</button>
      <button onClick={() => dispatch(GetAllData())} disabled={state.CounterReducer.count <= 10}>Show</button>
      {/* 
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Location</th>
            <th>Number</th>
          </tr>
        </thead>
        <tbody>
          {state.UserReducer.users.map((index,res)=>(
          <tr>
            <th>{index}</th>
            <th>{res.</th>
            <th></th>
            <th></th>
            <th></th>
          </tr>
          ))}
        </tbody>
      </table> */}
    </>

  )
}

export default ReduxBtn