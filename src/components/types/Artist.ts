// Artist object defined by supabase columns
type Artist = {
    artistId: bigint;
    firstName: string | null;
    lastName: string | null;
    // fullname must have two strings and a space and be defined when the Artist object is made 
    fullName: `${Artist['firstName']} ${Artist['lastName']}` | null;
    nationality: string | null;
    gender: string | null;
    yearOfBirth: bigint | null;
    yearOfDeath: bigint | null;
    details: string | null;
    artistLink: string | null;
}

export default Artist;