import Artist from "@/components/types/Artist";
import { Painting } from "@/components/types/Painting";

interface GetImageProps {
    painting?: Painting;
    artist?: Artist;
    width: string;
}

const GetImage = ({ painting, artist, width }: GetImageProps) => {

    // Images use the painting filename or artist ID depending on the selected item.
    const imageType = painting ? 'paintings' : 'artists';
    var imgFilename = artist?.artistId.toString();
    if (painting) {
        imgFilename = painting.imageFileName.toString();
        while (imgFilename.length < 6) {
            imgFilename = "0" + imgFilename;
        }
    }

    return (
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden">
            <img src={`https://res.cloudinary.com/funwebdev/image/upload/w_${width}/art/${imageType}/${imgFilename}`}
                className="max-h-full max-w-full object-contain" />
        </div>
    )
}

export default GetImage;