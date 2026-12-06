import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import useAppStore from "@/hooks/providers";
import { FavouriteButton } from '../shared/FavouriteButton';


const GalleryInfo = () => {
    const gallery = useAppStore((state) => state.gallery);
    if (!gallery) return;
    const toggleFavouriteGallery = useAppStore((state) => state.toggleFavouriteGallery);
    const isGalleryFavourited = useAppStore((state) => state.isGalleryFavourited(gallery));

    return (
        <div className="h-full min-h-0 w-5/6 overflow-auto">
            {<div className="p-4">
                <div className="flex items-center gap-4 mb-2">
                    <h2 className="text-xl font-bold mb-2">{gallery.galleryName}</h2>
                    <FavouriteButton item={gallery!} toggleFavourite={toggleFavouriteGallery} isFavourited={isGalleryFavourited} />
                </div>
                <p className="mb-1"><strong>Native Name:</strong> {gallery.galleryNativeName}</p>
                <p className="mb-1"><strong>City:</strong> {gallery.galleryCity}</p>
                <p className="mb-1"><strong>Address:</strong> {gallery.galleryAddress}</p>
                <p className="mb-1"><strong>Country:</strong> {gallery.galleryCountry}</p>
                <p className="mb-1"><strong>Website:</strong> <a className="text-blue-500 hover:underline" href={gallery.galleryWebSite || '#'} target="_blank" rel="noopener noreferrer">Visit Website</a></p>
                <MapContainer className="h-80 w-200" center={[gallery.latitude as number, gallery.longitude as number]} zoom={13} scrollWheelZoom={true}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={[gallery.latitude as number, gallery.longitude as number]}>
                        <Popup>
                            A pretty CSS3 popup. <br /> Easily customizable.
                        </Popup>
                    </Marker>
                </MapContainer>
            </div>}
        </div>
    )
}

// const GalleryInfo = () => {
//     const gallery = useAppStore((state) => state.gallery);

//     if (!gallery) {
//         return (
//             <div className="flex w-5/6 items-center justify-center">
//                 Select a gallery for details
//             </div>
//         );
//     }

//     return (
//         <div className="w-5/6">
//             <div className="p-4">
//                 <h2 className="text-xl font-bold mb-2">{gallery.galleryName}</h2>
//                 <p className="mb-1"><strong>Native Name:</strong> {gallery.galleryNativeName}</p>
//                 <p className="mb-1"><strong>City:</strong> {gallery.galleryCity}</p>
//                 <p className="mb-1"><strong>Address:</strong> {gallery.galleryAddress}</p>
//                 <p className="mb-1"><strong>Country:</strong> {gallery.galleryCountry}</p>
//                 <p className="mb-1"><strong>Website:</strong> <a className="text-blue-500 hover:underline" href={gallery.galleryWebSite || '#'} target="_blank" rel="noopener noreferrer">Visit Website</a></p>
//                 {typeof gallery.latitude === "number" &&
//                     Number.isFinite(gallery.latitude) &&
//                     typeof gallery.longitude === "number" &&
//                     Number.isFinite(gallery.longitude) ? (
//                     <MapContainer className="h-80 w-200" center={[gallery.latitude, gallery.longitude]} zoom={13} scrollWheelZoom={true}>
//                         <TileLayer
//                             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                         />
//                         <Marker position={[gallery.latitude, gallery.longitude]}>
//                             <Popup>
//                                 A pretty CSS3 popup. <br /> Easily customizable.
//                             </Popup>
//                         </Marker>
//                     </MapContainer>
//                 ) : (
//                     <p className="mb-1">Map coordinates are unavailable for this gallery.</p>
//                 )}
//             </div>
//         </div>
//     )
// }

export default GalleryInfo;