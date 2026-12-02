type Genre = {
    genreID: bigint;
    genreName: string | null;
    eraID: bigint | null;
    googleDescription: string | null;
    wikiLink: string | null;
}

export default Genre;