
import { Route, Routes } from 'react-router-dom'
import './App.css'
import EmailPlanSystem from './pages/Emailplan'

function App() {

  return (
    <>
<Routes>
  <Route path='/' element={<EmailPlanSystem/>}/>
</Routes>
    </>
  )
}

export default App
