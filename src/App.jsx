import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import ProjectDetails from './pages/ProjectDetails'
import Dashboard from './pages/Dashboard'
import { useState } from 'react'
import projects from "./data/projects.js"

function App() {
  return (
    <div className='min-h-screen bg-slate-950 text-white'>
      <Navbar />
      {/* <Home /> */}
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/explore' element={<Explore/>} />
        <Route path='/projects/:id' element={<ProjectDetails/>}></Route>
        <Route path='/dashboard' element = {<Dashboard/>}></Route>
      </Routes>
    </div>
  )
}

export default App