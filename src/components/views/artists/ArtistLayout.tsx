import { useEffect } from "react";
import ArtistInfo from "./ArtistInfo";
import { ArtistList } from "./ArtistList";
import useAppStore from "@/hooks/providers";
import { LoaderCircle } from "lucide-react";

const Artists = ({ name = "Artists" }) => {
    const artists = useAppStore((state) => state.artists);
    const setArtists = useAppStore((state) => state.setArtists);
    const artist = useAppStore((state) => state.artist);

    useEffect(() => {
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/artists';
        if (artists.length <= 0) {
            fetch(url)
                .then(resp => resp.json())
                .then(data => setArtists(data))
                .catch(err => console.error(err));
        }
    }, [artists.length, setArtists]);

    return (
        <div className="flex h-full min-h-0 flex-col">
            <h1>{name}</h1>
            <div className="min-h-0 flex-1">{artists.length != 0 ? <div className="flex h-full min-h-0 flex-row w-full">
                {<ArtistList />}
                {artist ? <ArtistInfo /> : <div className="min-h-0 flex-1 overflow-auto">Select artist to see more</div>}
            </div> : <div className="flex h-full items-center justify-center"><LoaderCircle className="h-20 w-20 animate-spin" /></div>}
            </div>
        </div>
    )
}

export default Artists;