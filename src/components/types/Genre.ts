type Genre = {
    genreId: bigint;
    genreName: string | null;
    eraId: bigint | null;
    googleDescription: string | null;
    wikiLink: string | null;
}

export default Genre;