import React from 'react'

const App = () => {

  const users = [
  {
    
    fullName: "Tony Stark",
    title: "Iron Man - Tech Genius",
    profile: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1531297461136-82ae96c51248?w=1000&auto=format&fit=crop&q=60",
    likesCount: 34200,
    viewsCount: 150000,
    followed: true
  },
  {
    
    fullName: "Bruce Wayne",
    title: "The Dark Knight",
    profile: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=1000&auto=format&fit=crop&q=60",
    likesCount: 28500,
    viewsCount: 120000,
    followed: false
  },
  {
    
    fullName: "Diana Prince",
    title: "Wonder Woman",
    profile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=1000&auto=format&fit=crop&q=60",
    likesCount: 45000,
    viewsCount: 210000,
    followed: true
  },
  {
    
    fullName: "Peter Parker",
    title: "Spider-Man",
    profile: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&auto=format&fit=crop&q=60",
    likesCount: 52000,
    viewsCount: 300000,
    followed: true
  },
  {
    
    fullName: "Natasha Romanoff",
    title: "Black Widow",
    profile: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1000&auto=format&fit=crop&q=60",
    likesCount: 19500,
    viewsCount: 88000,
    followed: false
  },
  {
    
    fullName: "Clark Kent",
    title: "Superman",
    profile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&auto=format&fit=crop&q=60",
    likesCount: 41000,
    viewsCount: 185000,
    followed: true
  },
  {
    
    fullName: "Wanda Maximoff",
    title: "Scarlet Witch",
    profile: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1000&auto=format&fit=crop&q=60",
    likesCount: 67000,
    viewsCount: 420000,
    followed: true
  },
  {
  
    fullName: "Steve Rogers",
    title: "Captain America",
    profile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=1000&auto=format&fit=crop&q=60",
    likesCount: 22000,
    viewsCount: 95000,
    followed: false
  },
  {
    
    fullName: "T'Challa",
    title: "Black Panther",
    profile: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1000&auto=format&fit=crop&q=60",
    likesCount: 38000,
    viewsCount: 160000,
    followed: true
  },
  {
    
    fullName: "Carol Danvers",
    title: "Captain Marvel",
    profile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
    coverImage: "https://images.unsplash.com/photo-1446776811953-71b905e04584?w=1000&auto=format&fit=crop&q=60",
    likesCount: 29000,
    viewsCount: 115000,
    followed: false
  }
];

  return (
    <div className='bg-black text-white h-screen'>
      { users.map(function(elem){

        return <h1>{elem.fullName}</h1>
      })}
    </div>
  )
}

export default App
