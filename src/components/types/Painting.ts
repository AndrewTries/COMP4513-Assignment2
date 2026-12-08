import Artist from "./Artist";
import type { JSONAnnotations } from "./Color";
import Gallery from "./Gallery";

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
    cost: bigint | null;
    MSRP: bigint | null;
    googleLink: string | null;
    googleDescription: string | null;
    wikiLink: string | null;
    jsonAnnotations: JSONAnnotations | null;
}

type PaintingX = Painting & {
    galleryName: string;
    artistName: string;
}

export type { Painting, PaintingX };
