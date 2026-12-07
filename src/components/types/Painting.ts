import type { JSONAnnotations } from "./Color";

type Painting = {
    paintingID: bigint;
    artistId: bigint;
    galleryID: bigint;
    imageFileName: bigint;
    title: string;
    shapeID: bigint;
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

type FullPainting = {
    painting: Painting;
    galleryName: string;
    artistName: string;
}

export type { Painting, FullPainting };
