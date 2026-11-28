import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'

function App() {
  return (
    <div className='min-h-screen bg-slate-950 text-white'>
      <Navbar />
      {/* <Home /> */}
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Explore' element={<Explore/>} />
      </Routes>
    </div>
  )
}

export default App