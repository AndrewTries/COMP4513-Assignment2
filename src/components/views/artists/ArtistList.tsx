import { Button } from "@/components/ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import useAppStore from "@/hooks/providers";
import { href, Link } from "react-router";

// Displays all artists and updates the selected artist.
export const ArtistList = () => {
    const artists = useAppStore((state) => state.artists);
    const setArtist = useAppStore((state) => state.setArtist);

    return (
        <ScrollArea className='flex h-full w-full min-h-0 items-start'>
            <div className="p-4 flex flex-col items-start">
                <h2 className="mb-4 text-md leading-none font-medium font-bold pl-2">Artists</h2>
                {artists.map((artist) => {
                    return (
                        <div key={artist.artistId} className="flex w-full">
                            <Button key={artist.artistId} className="cursor-pointer justify-start w-full flex bg-text-primary text-red hover:bg-gray-100" onClick={() => setArtist(artist)}>
                                <Link to={href(`/artists/${artist.artistId}`)}>
                                    {artist.fullName}
                                </Link>
                            </Button>
                        </div>
                    )
                })}
            </div>
        </ScrollArea>
    )
}