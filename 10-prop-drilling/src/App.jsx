import React from 'react'
import { useState ,useContext} from 'react'
import Layout from './Layout'

export const AppState = React.createContext()
function App() {
	const [loading, setLoading] = useState(false)
	
	const OnSubmit = () =>
		{
			setLoading(true)
			
			setTimeout(() => {
				setLoading(false)
			}, 3000)
			
		}
		

  return (

	<AppState.Provider value={{loading, OnSubmit}}>
	  <div className="App">
		<Layout />
	</div>
	</ AppState.Provider>
  )
}

export default App
