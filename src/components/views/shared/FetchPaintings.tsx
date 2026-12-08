import Artist from "@/components/types/Artist";
import { Painting } from "@/components/types/Painting";

export function FetchPaintings(data: Painting[]) {
    return data.map((painting) => ({
        ...painting,
        artists: { ...painting.artists, fullName: `${painting.artists.firstName ?? ""} ${painting.artists.lastName ?? ""}`.trim() } as Artist
    }));
}