import Artist from "../types/Artist";

const ArtistInfo = ({ artist }: { artist: Artist | null }) => {
    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-2">{artist?.firstName + " " + artist?.lastName}</h2>
            <p className="mb-1"><strong>Native Name:</strong> {artist?.nationality}</p>
            <p className="mb-1"><strong>City:</strong> {artist?.gender}</p>
            <p className="mb-1"><strong>Address:</strong> {"Born: " + artist?.yearOfBirth + " Died: " + artist?.yearOfDeath}</p>
            <p className="mb-1"><strong>Country:</strong> {artist?.details}</p>
            <p className="mb-1"><strong>Website:</strong> <a className="text-blue-500 hover:underline" href={artist?.artistLink || '#'} target="_blank" rel="noopener noreferrer">See Artist Profile</a></p>
        </div>
    )
}

export default ArtistInfo;