import { useState } from 'react'
import AddUser from './AddUser'
import DisplayUser from './DisplayUser'
function App() {
    const [user,setUser] = useState('')

  return (
    <>
    <AddUser addUser={setUser} />
    <DisplayUser user={user} />
    </>
  )
}

export default App
