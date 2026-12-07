import { useEffect, useState } from "react";
import useAppStore from "@/hooks/providers";
import { JSONAnnotations } from "@/components/types/Color";
import Artist from "@/components/types/Artist";
import Gallery from "@/components/types/Gallery";
import { Painting, FullPainting } from "@/components/types/Painting";

interface PaintingDetailsProps {
    name?: string;
    painting: Painting;
    // type: 
}
const FetchPaintings = ({ name = 'Painting Details', painting }: PaintingDetailsProps) => {
    const [paintingColors, setPaintingColors] = useState<JSONAnnotations>();
    const [gallery, setGallery] = useState<Gallery>();
    const [artist, setArtist] = useState<Artist>();
    const setCurrentPopup = useAppStore((state) => state.setCurrentPopup);
    const toggleFavouritePainting = useAppStore((state) => state.toggleFavouritePainting);
    const isPaintingFavourited = useAppStore((state) => state.isPaintingFavourited(painting));

    const [fullPaintings, setFullPaintings] = useState<FullPainting[]>();

    useEffect(() => {
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/galleries/${painting.galleryID}`;
        fetch(url)
            .then(resp => resp.json())
            .then((data: Gallery[]) => setGallery(data[0]))
            .catch(err => console.error(err));
    }, [painting.galleryID]);

    useEffect(() => {
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/artists/${painting.artistId}`;
        fetch(url)
            .then(resp => resp.json())
            .then((data: Artist[]) => setArtist(data[0]))
            .catch(err => console.error(err));
    }, [painting.artistId]);

    useEffect(() => {
        if (painting.jsonAnnotations != null) {
            setPaintingColors(painting.jsonAnnotations);
        }
    }, [painting.jsonAnnotations]);

}