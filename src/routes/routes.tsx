import App from "@/App";
import { Route, Routes } from "react-router";
import GalleryInfo from "@/components/views/galleries/GalleryInfo";
import GalleryLayout from "@/components/views/galleries/GalleryLayout";
import { GalleryList } from "@/components/views/galleries/GalleryList";
import ArtistLayout from "@/components/views/artists/ArtistLayout";
import { ArtistList } from "@/components/views/artists/ArtistList";
import ArtistInfo from "@/components/views/artists/ArtistInfo";
import { PaintingLayout } from "@/components/views/paintings/PaintingLayout";


// Defines routes for the three main application views.
// Uses React Router and updates the URL. Only uses the declaritive version. 
// I would have used the framework version but did not add react router until late into the project so refactering was not ideal
export const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<App />}>
                <Route path="galleries" element={<GalleryLayout />}>
                    <Route index element={<GalleryList />} />
                    <Route path=":id" element={<GalleryInfo />} />
                </Route>

                <Route path="artists" element={<ArtistLayout />}>
                    <Route index element={<ArtistList />} />
                    <Route path=":id" element={<ArtistInfo />} />
                </Route>

                <Route path="paintings" element={<PaintingLayout />}>
                </Route>
            </Route>
        </Routes>
    )
}
