import React from 'react'
import { useState, useEffect } from 'react'

import { Button } from "@/components/ui/button"
import { TopNavigationBar } from './components/ui/top-navigation-bar'
import PaintingFilter from './components/views/PaintingFilter'
import Galleries from './components/views/Galleries'
import Artists from './components/views/Artists'
import { View } from './components/types/View'

function App() {

  const views: View[] = [<Galleries name="Galleries" />, <PaintingFilter name="Painting Filter" />, <Artists name="Artists" />];
  const [currentView, setCurrentView] = useState(views[0]);



  return (
    <div className="w-full h-full">
      <TopNavigationBar views={views} setCurrentView={setCurrentView} />
      <div>{currentView}</div>
      <Button>Click me</Button>
    </div>
  )
}

export default App
