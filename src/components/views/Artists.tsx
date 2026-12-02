import { useEffect, useState } from "react";
import Artist from "../types/Artist";
import { ViewProps } from "../types/View";
import { Button } from "../ui/button";
import ArtistInfo from "../ui/artist-info";

interface ArtistsProps extends ViewProps {
}

const Artists = ({ id = 1, name = 'Artists' }: ArtistsProps) => {
    const [artists, setArtists] = useState<Artist[]>([]);
    const [artist, setArtist] = useState<Artist | null>(null);

    useEffect(() => {
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/artists';
        if (artists.length <= 0) {
            fetch(url)
                .then(resp => resp.json())
                .then(data => { console.log(data); setArtists(data); })
                .catch(err => console.error(err));
        }
    }, []);

    return (
        <div>
            <h1>{name}</h1>,
            <div className="flex flex-col md:flex-row">
                <div>{artists.map((artist) => (
                    <div key={artist.artistID}>
                        <Button onClick={() => setArtist(artist)}>
                            {artist.firstName + " " + artist.lastName}
                        </Button>
                    </div>
                ))}
                </div>
                <div>
                    <ArtistInfo artist={artist ?? artists[0]} />
                </div>
            </div>
        </div>
    )
}

export default Artists;