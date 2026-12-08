import useAppStore from "@/hooks/providers";
import { useEffect, useState } from 'react';
import { Painting } from '@/components/types/Painting';
import { PaintingGrid } from "../shared/PaintingGrid";
import { FetchPaintings } from "../shared/FetchPaintings";


const ArtistPaintings = () => {
    const artist = useAppStore((state) => state.artist);
    const [artistPaintings, setArtistPaintings] = useState<Painting[]>();

    if (!artist) return;
    useEffect(() => {
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/paintings/artist/${artist.artistId}`;
        fetch(url)
            .then(resp => resp.json())
            .then((data: Painting[]) => {
                const newData = FetchPaintings(data);
                setArtistPaintings(newData)
            })
            .catch(err => console.error(err));
    }, [artist.artistId]);

    return (<PaintingGrid name="Artist" paintings={artistPaintings ?? []} artistSort={false} sortByTitle={true} columnCount={2} width={"220"} />);
}

export default ArtistPaintings;