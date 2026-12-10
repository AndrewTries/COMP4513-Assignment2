import { useEffect } from "react";
import ArtistInfo from "./ArtistInfo";
import { ArtistList } from "./ArtistList";
import useAppStore from "@/hooks/providers";
import { LoaderCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import ArtistPaintings from "./ArtistPaintings";
import Artist from "@/components/types/Artist";

// Main landing page for the artist View.
const Artists = ({ name = "Artists" }) => {
    const artists = useAppStore((state) => state.artists);
    const setArtists = useAppStore((state) => state.setArtists);
    const artist = useAppStore((state) => state.artist);

    // Load artists once for the artist list.
    useEffect(() => {
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/artists';
        if (artists.length <= 0) {
            fetch(url)
                .then(resp => resp.json())
                .then((data: Artist[]) => {
                    const newData = data.map((art: Artist) => ({ ...art, fullName: `${art.firstName ?? ""} ${art.lastName ?? ""}`.trim() } as Artist))
                    setArtists(newData);
                })
                .catch(err => console.error(err));
        }
    }, [artists.length, setArtists]);

    return (
        <div className="h-full min-h-0">
            {
                artists.length != 0 ?
                    <div className="flex h-full min-h-0 flex-row w-full gap-4">
                        <div className="basis-1/6 flex h-full">
                            <ArtistList />
                            <Separator className="" orientation="vertical" />
                        </div>
                        {
                            artist ?
                                <div className="flex flex-row gap-4 basis-5/6 ">
                                    <div className="basis-3/5 flex h-full">
                                        <ArtistInfo />
                                    </div>
                                    <div className="basis-2/5 flex h-full">
                                        <Separator className="" orientation="vertical" />
                                        <ArtistPaintings />
                                    </div>
                                </div> :
                                <div className="basis-5/6 flex h-full w-full items-center justify-center">
                                    <div className="">Select an artist to see more</div>
                                </div>
                        }
                    </div> :
                    <div className="flex h-full items-center justify-center">
                        <LoaderCircle className="h-20 w-20 animate-spin" />
                    </div>
            }
        </div>
    )
}

export default Artists;