import React from 'react'
import Navbar from './components/Navbar'
import Men from './components/Men'
import Women from './components/Women'

const App = () => {

  const user1 = {
    name:'virat',
    age:36,
    gender:'male',
  }

  const user2 = {
    name:'rohit',
    age:38,
    gender:'male',
  }
  


  return (
    <div>
     {/* <Navbar title='CUROO' color='red' links ={['Home', 'About', 'Account', 'Contact']} />
     <Navbar title='MEDULANCE' color='blue' links ={['Home', 'About', 'Account', 'Contact','Video']} />
     <Navbar title='DHOOM' color='green' links ={['Home', 'About', 'Account', 'Contact']} /> */}

        {user1.gender=='male'?<Men />:<Women />}
    </div>
  )
}

export default App
