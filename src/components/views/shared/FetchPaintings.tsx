import Artist from "@/components/types/Artist";
import Genre from "@/components/types/Genre";
import { Painting } from "@/components/types/Painting";

// Adds the combined artist name to each painting received from the API.
export async function FetchPaintings(data: Painting[]): Promise<Painting[]> {
    return await Promise.all(data.map(async (painting) => ({
        ...painting,
        artists: { ...painting.artists, fullName: `${painting.artists.firstName ?? ""} ${painting.artists.lastName ?? ""}`.trim() } as Artist,
        genres: await fetchPaintingGenres(painting.paintingId)
    })));
}

async function fetchPaintingGenres(paintingId: bigint): Promise<Genre[]> {
    const genreUrl = `https://comp4513-assignment1-4lpi.onrender.com/api/genres/painting/${String(paintingId)}`;
    return await fetch(genreUrl)
        .then(resp => resp.json())
        .then((data: { genres: Genre }[]) => data.map(({ genres }) => genres))
        .catch(err => { console.error(err); return [] });
}
