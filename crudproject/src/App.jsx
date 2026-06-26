import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TopBar from './components/TopBar'
import AddForm from './components/AddForm'
import { Route, Routes } from 'react-router-dom'
import DataTable from './components/DataTable'
import EditForm from './components/EditForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <TopBar></TopBar>

     
     <Routes>
        <Route path='/' element={<DataTable/>}></Route>
        <Route path='/register' element={<AddForm/>}></Route>
        <Route path='/editform/:id' element={<EditForm/>}></Route>
     </Routes>


    </>
  )
}

export default App
