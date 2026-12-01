import { useState, useEffect } from 'react'

import Gallery from './components/views/Gallery'
import PaintingFilter from './components/views/PaintingFilter'
import Artist from './components/views/Artist'
import Painting from './components/Types/Painting'

import './App.css'

function App() {

  const [paintings, setPaintings] = useState<Painting[]>([]);

  useEffect(() => {
    const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/paintings/single/12';
    if (paintings.length <= 0) {
      fetch(url)
        .then(resp => resp.json())
        .then(data => { console.log(data); setPaintings(data); })
        .catch(err => console.error(err));
    }
  }, []);

  return (
    <>
      <p>Welcome to COMP4513 Assignment 2</p>
      <p>{paintings ? paintings[0]?.description : 'Loading...'}</p>
    </>
  )
}

export default App
