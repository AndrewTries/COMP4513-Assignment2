import { Button } from "@base-ui/react";
import { ScrollArea } from "../../ui/scroll-area";
import useAppStore from "@/hooks/providers";

export const ArtistList = () => {
    const artists = useAppStore((state) => state.artists);
    const setArtist = useAppStore((state) => state.setArtist);
    return (
        <ScrollArea className='h-full min-h-0 items-start w-1/6 cursor-pointer'>
            <div className="p-4">
                {artists.map((artist) => {
                    return (
                        <div key={artist.artistID}>
                            <Button className="cursor-pointer" onClick={() => setArtist(artist)}>
                                {`${artist.firstName} ${artist.lastName}`}
                            </Button>
                        </div>
                    )
                })}
            </div>
        </ScrollArea>
    )
}