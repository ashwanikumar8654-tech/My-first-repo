import React, { useState } from 'react'

const CrudApp = () => {
  const [input, setInput] = useState({ username: "", password: "" })
  const [users, setUsers] = useState([])
  const [isEdit, setIsEdit] = useState(null)
  const [error, setError] = useState({})
  console.log(error)
  let isdisable = input.username && input.password && !error.username && !error.password
  const validation = (name,value)=>{
    let error = ""
    if(!value){
      error = "Required"
    }else{
      if(name === "username" && value.length<6){
        error = "Invalid Username"
      }
      if(name === "password" && value.length < 8){
        error = "Invalid Password"
      }
    }
    return error;
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setInput({...input,[name]: value})
    setError({[name]: validation(name,value)})

    
  }
  const handleSubmit = () => {
    let data;
    if(isEdit === null){
      data = [...users, input]
    }else{
      let updateVal = users
      updateVal[isEdit] = input
      data = updateVal
      setIsEdit(null)
    }
    setUsers(data)
    setInput({ username: "", password: "" })
    alert("Username and Password Saved")
  }
  const handleDelete = (id) => {
    const filteredVal = users.filter((res , index) => index !== id)
    setUsers(filteredVal)
  }
  const handleEdit = (id) => {
    setInput(users[id])
    setIsEdit(id)
  }
  return (
    <>
      <div >
        <input onChange={handleChange} type="text" name='username' value={input.username} />
        <div>{error.username}</div>
        <input onChange={handleChange} type="password" name='password' value={input.password} />
        <div>{error.password}</div>
        <button type='button' onClick={handleSubmit} disabled={!isdisable}>{isEdit === null ?"Submit" : "Update"}</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>username</th>
            <th>password</th>
            <th>Actions</th>

          </tr>
        </thead>
        <tbody>
          {users.map((res, index) => (
            <tr key={index}>
              <th>{index + 1}</th>
              <th>{res.username}</th>
              <th>{res.password}</th>
              <th><button onClick={() => handleEdit(index)}>Edit</button><button onClick={() => handleDelete(index)}>Delete</button></th>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default CrudApp