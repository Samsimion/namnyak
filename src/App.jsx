import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import Contact from './pages/Contact';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>


      <Router>
        <Routes>

          
          <Route path='/' element={<Home/>} />
          <Route path='/gallery' element={<Gallery/>} />
          <Route path='/blogs' element={<Blog/>} />
          <Route path="/contacts" element={<Contact />} />

        </Routes>
      </Router>          
    </>
  )
}

export default App
