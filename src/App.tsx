import GalleryLayout from './components/views/galleries/GalleryLayout'
import ArtistLayout from './components/views/artists/ArtistLayout'
import { Display, View } from './components/types/View'
import { PaintingLayout } from './components/views/paintings/PaintingLayout'
import { TopNavigationBar } from './components/views/shared/TopNavigationBar'
import useAppStore from './hooks/providers'

// Renders the navigation bar and the active main view.
function App() {

  const views: View[] = [
    <GalleryLayout key={Display.Gallery} name={Display.Gallery} />,
    <ArtistLayout key={Display.Artist} name={Display.Artist} />,
    <PaintingLayout key={Display.Artist} name={Display.Painting} />,
  ];

  const currentView = useAppStore((state) => state.currentView) ?? views[0];
  const currentPopup = useAppStore((state) => state.currentPopup);

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden">
      <TopNavigationBar views={views} />
      <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="min-h-0 flex-1 overflow-hidden">{currentView}</div>
        {currentPopup && <div className="shrink-0 p-2">{currentPopup}</div>}
      </main>
    </div>
  )
}

export default App
