import React from 'react'

const Card = () => {
  return (
    <div className=' w-[24vw] rounded-xl py-8 px-8 flex items-center  flex-col text-center bg-white text-black'>
        <img className='h-24 w-24 rounded-full' src="https://images.unsplash.com/photo-1768049994214-5df7d70fc078?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
        <h1 className='text-2xl mt-2 font-semibold'>Prathamesh </h1>
        <h5 className='  text-blue-600 text-lg font-semibold my-3 '>Developer</h5>
        <p className='text-xs font-medium leading-tight'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, animi.</p>
        <button className='px-4 py-2 text-xs rounded cursor-pointer active:scale-95 bg-red-600 text-white font-semibold mt-3'>Remove</button> 
    </div>
  )
}

export default Card
