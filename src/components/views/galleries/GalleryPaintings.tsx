import useAppStore from "@/hooks/providers";
import { useEffect, useState } from 'react';
import { Painting } from '@/components/types/Painting';
import { PaintingGrid } from "../shared/PaintingGrid";


const GalleryPaintings = () => {
    const gallery = useAppStore((state) => state.gallery);
    const [paintings, setPaintings] = useState<Painting[]>();

    if (!gallery) return;
    useEffect(() => {
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/paintings/galleries/${gallery.galleryId}`;
        fetch(url)
            .then(resp => resp.json())
            .then((data: Painting[]) => setPaintings(data))
            .catch(err => console.error(err));
    }, [gallery.galleryId]);

    return (<PaintingGrid name="Gallery" paintings={paintings ?? []} artistSort={true} columns="2" width={"220"} />);
}

export default GalleryPaintings;