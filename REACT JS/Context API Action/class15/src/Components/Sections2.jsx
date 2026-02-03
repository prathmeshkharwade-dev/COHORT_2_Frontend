import React, { useContext } from 'react'
import { ThemeDataContext } from '../Context/TheameContext'

const Sections2 = () => {

 const data =  useContext(ThemeDataContext)

  return (
    <div>
      <h2>Secttion2</h2>
      <p>{data}</p>
    </div>
  )
}

export default Sections2
