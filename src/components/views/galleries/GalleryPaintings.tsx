import useAppStore from "@/hooks/providers";
import { useEffect, useState } from 'react';
import { Painting } from '@/components/types/Painting';
import { PaintingGrid } from "../shared/PaintingGrid";
import { FetchPaintings } from "../shared/FetchPaintings";


const GalleryPaintings = () => {
    const gallery = useAppStore((state) => state.gallery);
    const [galleryPaintings, setGalleryPaintings] = useState<Painting[]>();

    if (!gallery) return;
    useEffect(() => {
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/paintings/galleries/${gallery.galleryId}`;
        fetch(url)
            .then(resp => resp.json())
            .then((data: Painting[]) => {
                const newData = FetchPaintings(data);
                setGalleryPaintings(newData);
            })
            .catch(err => console.error(err));
    }, [gallery.galleryId]);

    return (<PaintingGrid name="Gallery" paintings={galleryPaintings ?? []} artistSort={true} sortByTitle={true} columnCount={2} width={"220"} />);
}

export default GalleryPaintings;