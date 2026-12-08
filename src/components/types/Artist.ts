type Artist = {
    artistId: bigint;
    firstName: string | null;
    lastName: string | null;
    fullName: `${Artist['firstName']} ${Artist['lastName']}` | null;
    nationality: string | null;
    gender: string | null;
    yearOfBirth: bigint | null;
    yearOfDeath: bigint | null;
    details: string | null;
    artistLink: string | null;
}

export default Artist;