import React from 'react'
import { useParams } from 'react-router-dom'

const AnyCourses = () => {

   const params = useParams()
   console.log(params.courseId);


  return (
    <h1 className=' capitalize  text-5xl whitespace-nowrap underline font-bold fixed left-[50vw] -translate-x-1/2 '>{params.courseId }Course page </h1>
  )
}

export default AnyCourses
