// Gallery object defined by supabase columns
type Gallery = {
    galleryId: bigint;
    galleryName: string | null;
    galleryNativeName: string | null;
    galleryCity: string | null;
    galleryAddress: string | null;
    galleryCountry: string | null;
    latitude: number | null;
    longitude: number | null;
    galleryWebSite: string | null;
    flickrPlaceId: string | null;
    yahooWoeId: bigint | null;
    googlePlaceId: string | null;
}

export default Gallery;