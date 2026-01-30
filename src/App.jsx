import React, { useEffect, useState } from 'react'

const App = () => {
  const [Data, setData] = useState({
    username: "",
    password: "",
    email: ""
  })
  const [User, setUser] = useState([])

  function handleChange(e) {
    setData({ ...Data, [e.target.name]: e.target.value })
  }

  function DeleteUser(id) {
    const data = User.find((value) => {
      return value.id === id
    })
    console.log(data)
    setUser(c => c.filter(value => value.id !== id))
  }

  function EditUser(id) {
    const data = User.find((value) => {
      return value.id === id
    })

    setData(data)
  }
  useEffect(() => {
    console.log(User)
  }, [User])
  return (
    <div>
      <form onSubmit={(e) => {
        e.preventDefault()
        console.log("My Data : ", Data)
        setUser([...User, { ...Data, id: Date.now() }])
        setData({
          username: "",
          password: "",
          email: ""
        })
      }}>
        <label htmlFor="username">Username</label>
        <input type="text" id='username' value={Data.username} name='username' onChange={handleChange} />
        <br />
        <br />
        <label htmlFor="password">Password</label>
        <input type="password" id='password' value={Data.password} name='password' onChange={handleChange} />
        <br />
        <br />
        <label htmlFor="email">Email</label>
        <input type="email" id='email' value={Data.email} name='email' onChange={handleChange} />
        <br />
        <br />
        <button type='submit'>Submit</button>
        <br />
        <br />
        <button type='button' onClick={() => {
          const NewArray = User.filter((v) => v.id !== Data.id)
          setUser([...NewArray, Data])
          setData({
            username: "",
            password: "",
            email: ""
          })
        }} >Edit</button>
      </form>
      <table border="1px" cellPadding="18px">
        <tr>
          <th>No</th>
          <th>Name</th>
          <th>Email</th>
          <th>Delete</th>
          <th>Edit</th>
        </tr>
        {
          User.map((value, index) => (
            <tr key={index}>
              <td>{index}</td>
              <td>{value.username}</td>
              <td>{value.email}</td>
              <td>
                <button onClick={() => {
                  DeleteUser(value.id)
                }}>Delete</button>
              </td>
              <td>
                <button onClick={() => {
                  EditUser(value.id)
                }}>Edit</button>
              </td>
            </tr>
          ))
        }
      </table>
    </div >
  )
}

export default App
