import { useState } from "react"

function AddUser({addUser}){
    return(
        <div>
            <h2>Add User </h2>
           <input type="text" onChange={(event) => addUser(event.target.value)}/> 
            <hr />
        </div>
    )
}

export default AddUser