import React from 'react'
import {  useContext} from 'react'
import { AppState } from './App'
function Button() {
  const {loading, OnSubmit} = useContext(AppState)
  return (

    <button  disabled={loading} onClick={OnSubmit} >
      {loading ? 'Loading...' : 'Submit'}
    </button>
  )
}

export default Button
