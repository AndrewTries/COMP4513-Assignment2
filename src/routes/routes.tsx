import App from "@/App";
import { Route, Routes } from "react-router";
import GalleryInfo from "@/components/views/galleries/GalleryInfo";
import GalleryLayout from "@/components/views/galleries/GalleryLayout";
import { GalleryList } from "@/components/views/galleries/GalleryList";
import ArtistLayout from "@/components/views/artists/ArtistLayout";
import { ArtistList } from "@/components/views/artists/ArtistList";
import ArtistInfo from "@/components/views/artists/ArtistInfo";
import { PaintingLayout } from "@/components/views/paintings/PaintingLayout";
import { PaintingInfo } from "@/components/views/paintings/PaintingInfo";
// import PaintingFilter from "@/components/views/paintings/PaintingFilter";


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
                    {/* <Route index element={<PaintingFilter />} />
                    <Route path=":id" element={<PaintingInfo />} /> */}
                </Route>
            </Route>
        </Routes>
    )
}
