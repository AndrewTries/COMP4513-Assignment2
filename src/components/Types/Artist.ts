type Artist = {
    artistID: number;
    firstName: string | null;
    lastName: string | null;
    nationality: string | null;
    gender: string | null;
    yearOfBirth: bigint | null;
    yearOfDeath: bigint | null;
    details: string | null;
    artistLink: string | null;
}

export default Artist;