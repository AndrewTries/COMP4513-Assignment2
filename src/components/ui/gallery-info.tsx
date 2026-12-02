import Gallery from "../types/Gallery";

const GalleryInfo = ({ gallery }: { gallery: Gallery | null }) => {
    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-2">{gallery?.galleryName}</h2>
            <p className="mb-1"><strong>Native Name:</strong> {gallery?.galleryNativeName}</p>
            <p className="mb-1"><strong>City:</strong> {gallery?.galleryCity}</p>
            <p className="mb-1"><strong>Address:</strong> {gallery?.galleryAddress}</p>
            <p className="mb-1"><strong>Country:</strong> {gallery?.galleryCountry}</p>
            <p className="mb-1"><strong>Website:</strong> <a className="text-blue-500 hover:underline" href={gallery?.galleryWebSite || '#'} target="_blank" rel="noopener noreferrer">Visit Website</a></p>
        </div>
    )
}

export default GalleryInfo;