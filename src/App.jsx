import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import ProjectDetails from './pages/ProjectDetails'
import Dashboard from './pages/Dashboard'
import { useState } from 'react'
import projects from "./data/projects.js"
import { useParams } from "react-router-dom"

function App() {
  const [projectList , setProjectList] = useState(projects);
  return (
    <div className='min-h-screen bg-slate-950 text-white'>
      <Navbar />
      {/* <Home /> */}
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/explore' element={<Explore 
        projectList = {projectList} />} />
        <Route path='/projects/:id' element={<ProjectDetails
        projectList = {projectList}
        setProjectList = {setProjectList} />}></Route>
        <Route path='/dashboard' element = {<Dashboard 
        projectList = {projectList}
        setProjectList = {setProjectList} />}></Route>
      </Routes>
    </div>
  )
}

export default App;