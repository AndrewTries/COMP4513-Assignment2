import Artist from "@/components/types/Artist";
import { Button } from "@/components/ui/button";
import useAppStore from "@/hooks/providers";
import { AxeIcon, StarIcon } from "lucide-react";
import { useState } from "react";
import { FavouriteButton } from "../shared/FavouriteButton";
import { useParams } from "react-router";
import GetImage from "../shared/GetImage";

const ArtistInfo = () => {
    const artist = useAppStore((state) => state.artist);
    if (!artist) return;
    const toggleFavouriteArtist = useAppStore((state) => state.toggleFavouriteArtist);
    const isArtistFavourited = useAppStore((state) => state.isArtistFavourited(artist!));

    return (
        <div className="h-full min-h-0 overflow-auto">
            <div className="p-4 grid min-h-0 min-w-0 grid-cols-2 gap-6 overflow-hidden">
                <GetImage artist={artist} width={"400"} />
                <div>
                    <div className="flex items-center gap-4 mb-2">
                        <h2 className="text-xl font-bold">{artist.firstName + " " + artist.lastName}</h2>
                        <FavouriteButton item={artist} toggleFavourite={toggleFavouriteArtist} isFavourited={isArtistFavourited} />
                    </div>
                    <p className="mb-1"><strong>Nationality:</strong> {artist.nationality}</p>
                    <p className="mb-1"><strong>Gender:</strong> {artist.gender}</p>
                    <p className="mb-1"><strong>Years:</strong> {"Born: " + artist.yearOfBirth + " Died: " + artist.yearOfDeath}</p>
                    <p className="mb-1"><strong>Website:</strong> <a className="text-blue-500 hover:underline" href={artist.artistLink || '#'} target="_blank" rel="noopener noreferrer">See Artist Profile</a></p>
                    <p className="mb-1"><strong>About:</strong> {artist.details}</p>

                </div>

            </div>
            <div>

            </div>
        </div>
    )
}

export default ArtistInfo;