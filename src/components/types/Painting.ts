import Artist from "./Artist";
import type { JSONAnnotations } from "./Color";
import Gallery from "./Gallery";
import Genre from "./Genre";

// Painting object defined by supabase columns
// Also contains full gallery and artist objects as defined by the APIs in assignment 1 and because it means these addional fields did not have to be composed locally
type Painting = {
    paintingId: bigint;
    artistId: bigint;
    artists: Artist;
    galleryId: bigint;
    galleries: Gallery;
    imageFileName: bigint;
    title: string;
    shapeId: bigint;
    museumLink: string | null;
    accessionNumber: string | null;
    copyrightText: string | null;
    description: string | null;
    excerpt: string | null;
    yearOfWork: bigint | null;
    width: bigint | null;
    height: bigint | null;
    medium: string | null;
    genres: Genre[];
    cost: bigint | null;
    MSRP: bigint | null;
    googleLink: string | null;
    googleDescription: string | null;
    wikiLink: string | null;
    jsonAnnotations: JSONAnnotations | null;
}

export type { Painting };
