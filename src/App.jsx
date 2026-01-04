import React from 'react'
import './App.css'
import Home from './components/Home'
import { Route, Routes } from 'react-router-dom'
import EditorPage from './components/EditorPage'
import {Toaster} from 'react-hot-toast'

function App() {

  return (
   <div >
    <Toaster position="top-center">
    </Toaster>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/editor/:roomId' element={<EditorPage />} />
    </Routes>
   </div>
  )
}

export default App
