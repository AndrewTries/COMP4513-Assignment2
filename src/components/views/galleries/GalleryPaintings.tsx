import useAppStore from "@/hooks/providers";
import { useEffect, useState } from 'react';
import { Painting } from '@/components/types/Painting';
import { PaintingGrid } from "../shared/PaintingGrid";
import { FetchPaintings } from "../shared/FetchPaintings";


// Loads and displays paintings housed in the selected gallery.
const GalleryPaintings = () => {
    const gallery = useAppStore((state) => state.gallery);
    const [galleryPaintings, setGalleryPaintings] = useState<Painting[]>([]);

    // Retrieves all gallery paintings for the gallery and sets them
    useEffect(() => {
        if (!gallery) return;
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/paintings/galleries/${gallery.galleryId}`;
        fetch(url)
            .then(resp => resp.json())
            .then(async (data: Painting[]) => {
                const newData = await FetchPaintings(data);
                setGalleryPaintings(newData);
            })
            .catch(err => console.error(err));
    }, [gallery]);

    if (!gallery) return null;
    return (<PaintingGrid name="Gallery" paintings={galleryPaintings ?? []} artistSort={true} sortByTitle={true} columnCount={2} width={"220"} />);
}

export default GalleryPaintings;