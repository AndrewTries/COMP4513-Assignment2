import useAppStore from "@/hooks/providers";
import { useEffect, useState } from 'react';
import { Painting } from '@/components/types/Painting';
import { PaintingGrid } from "../shared/PaintingGrid";
import { FetchPaintings } from "../shared/FetchPaintings";


// Loads and displays paintings created by the selected artist.
const ArtistPaintings = () => {
    const artist = useAppStore((state) => state.artist);
    const [artistPaintings, setArtistPaintings] = useState<Painting[]>([]);

    useEffect(() => {
        if (!artist) return;
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/paintings/artist/${artist.artistId}`;
        fetch(url)
            .then(resp => resp.json())
            .then(async (data: Painting[]) => {
                const newData = await FetchPaintings(data);
                setArtistPaintings(newData)
            })
            .catch(err => console.error(err));
    }, [artist]);

    if (!artist) return null;
    return (<PaintingGrid name="Artist" paintings={artistPaintings ?? []} artistSort={false} sortByTitle={true} columnCount={2} width={"220"} />);
}

export default ArtistPaintings;