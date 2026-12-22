import Button from './Button'
import { useContext } from 'react'
import { AppState } from './App'

function Form( ) {

  const {loading, OnSubmit} = useContext(AppState)

  return (
    <div>
      {loading ? <p>Form is loading...</p> : <p>Form is not loading</p>}
      <Button Isloading={loading} OnSubmit={OnSubmit} />
    </div>
  )
}

export default Form
