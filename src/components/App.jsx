import { Route, Routes } from 'react-router-dom'

import NavBar from './NavBar'
import Home from './Home'
import Footer from './Footer'
import About from './About'
import Contact from './Contact'
import LocaleSync from './LocaleSync'
import Seo from './Seo'

function App() {

  return (
    <>
      <LocaleSync />
      <Seo />
      <NavBar />
      
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/about/' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/contact/' element={<Contact />} />
        <Route path='/el' element={<Home />} />
        <Route path='/el/' element={<Home />} />
        <Route path='/el/about' element={<About />} />
        <Route path='/el/about/' element={<About />} />
        <Route path='/el/contact' element={<Contact />} />
        <Route path='/el/contact/' element={<Contact />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
