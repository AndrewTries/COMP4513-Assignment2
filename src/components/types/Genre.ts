// Genre object defined by supabase columns
type Genre = {
    genreId: bigint;
    genreName: string;
    eraId: bigint | null;
    googleDescription: string | null;
    wikiLink: string | null;
}

export default Genre;