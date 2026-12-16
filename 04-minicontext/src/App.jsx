import './App.css'
import UserContextProvider from './Context/UseContextProvider'
import Login from './Components/Login'
import Profile from './Components/Profile'

function App() {

  return (
    <UserContextProvider>
      <h1>Hello ibrahim</h1>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App
