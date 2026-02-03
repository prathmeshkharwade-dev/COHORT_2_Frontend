import React, { useContext } from 'react'
import { ThemeDataContext } from '../Context/TheameContext';

const Navebar = () => {

  const [theme,setTheme] = useContext(ThemeDataContext)

  return (
    <div className='nav'>
      <h1>Navbar - </h1>
      <h2>{theme}</h2>
      <button onClick={()=>{
        if(theme == 'light'){
        setTheme('dark')
      }else{
        setTheme('light')
      }
      }}>Change theme</button>
    </div>
  )
}

export default Navebar
 