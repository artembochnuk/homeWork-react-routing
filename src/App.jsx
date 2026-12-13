import { Route, Routes } from "react-router"
import About from './pages/About'
import Contacts from './pages/Contacts'
import Courses from './pages/Courses'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Teachers from './pages/Teachers'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contacts" element={<Contacts/>}/>
          <Route path="/courses" element={<Courses/>}/>
          <Route path="/teachers" element={<Teachers/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      <Footer/>
    </>
  )
}

export default App
