import React from 'react'
import Card from './components/card'


const App = () => {


  const users =['anubhav', 'aniket','nikhil']

  return (
    <div className='p-3 h-screen text-red-600 bg-black'>
     { users.map(function(elem){
      return <Card user={elem}/>
     }) }
    </div>
  )
}

export default App
