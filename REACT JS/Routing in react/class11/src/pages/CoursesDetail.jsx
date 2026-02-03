import React from 'react'
import { useParams } from 'react-router-dom'

const CoursesDetail = () => {

    const  params = useParams()

  return (
    <h1 className='capitalize text-5xl  underline font-bold   '>{params.courseId}Course Detail page  </h1>
  )
}

export default CoursesDetail
