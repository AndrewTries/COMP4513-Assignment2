import GalleryLayout from './components/views/galleries/GalleryLayout'
import ArtistLayout from './components/views/artists/ArtistLayout'
import { Display, View } from './components/types/View'
import { Popup } from './components/types/Popup'
import AboutUs from './components/dialogs/AboutUs'
import Favourites from './components/dialogs/Favourites'
import PaintingDetails from './components/dialogs/PaintingDetails'
import Gallery from './components/types/Gallery'
import Artist from './components/types/Artist'
import { Painting } from './components/types/Painting'
import { PaintingLayout } from './components/views/paintings/PaintingLayout'
import { TopNavigationBar } from './components/views/shared/TopNavigationBar'
import useAppStore from './hooks/providers'

function App() {

  const views: View[] = [
    <GalleryLayout name={Display.Gallery} />,
    <ArtistLayout name={Display.Artist} />,
    <PaintingLayout name={Display.Painting} />,
  ];

  const popups: Popup[] = [
    <Favourites name="Favourites" />,
    <AboutUs name="About Us" />
  ];

  const currentView = useAppStore((state) => state.currentView) ?? views[0];
  const currentPopup = useAppStore((state) => state.currentPopup);

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden">
      <TopNavigationBar views={views} />
      <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="min-h-0 flex-1 overflow-hidden p-2">{currentView}</div>
        {currentPopup && <div className="shrink-0 p-2">{currentPopup}</div>}
      </main>
    </div>
  )
}

export default App
