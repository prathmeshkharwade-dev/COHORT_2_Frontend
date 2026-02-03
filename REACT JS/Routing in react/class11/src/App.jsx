
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Navbar from './components/Navbar'
import Men from './pages/Men'
import Women from './pages/Women'
import RandomAbout from './pages/RandomAbout'
import Courses from './pages/Courses'
import Cohort1 from './pages/Cohort1'
import AnyCourses from './pages/AnyCourses'
import CoursesDetail from './pages/CoursesDetail'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/product' element={<Product />} />
        <Route path='/courses' element={<Courses />} />

        {/* Nested Routes  */}
        <Route path='/product/men' element={<Men />} />
        <Route path='/product/women' element={<Women />} />

        {/* Dynamic Route  */}
        <Route path='/about/:id' element={<RandomAbout />} />
        <Route path='/courses/:courseId' element={<AnyCourses />} />

        {/* Nested Dynamic Routes  */}
        <Route path='/courses/:courseId/detail' element={<CoursesDetail />} />

        {/* Notfound Page  */}
        <Route path='/*' element={<NotFound />} />

      </Routes>
    </div>
  )
}

export default App
