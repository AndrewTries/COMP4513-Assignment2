import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { JSONAnnotations } from "../types/Color";
import { useEffect, useState } from "react";
import { FavouriteButton } from "../views/shared/FavouriteButton";
import useAppStore from "@/hooks/providers";
import Gallery from "../types/Gallery";
import Artist from "../types/Artist";
import Painting from "../types/Painting";


interface PaintingDetailsProps {
    name?: string;
    painting: Painting;
}

const PaintingDetails = ({ name = 'Painting Details', painting }: PaintingDetailsProps) => {
    const [paintingColors, setPaintingColors] = useState<JSONAnnotations>();
    const [gallery, setGallery] = useState<Gallery>();
    const [artist, setArtist] = useState<Artist>();
    const setCurrentPopup = useAppStore((state) => state.setCurrentPopup);
    const toggleFavouritePainting = useAppStore((state) => state.toggleFavouritePainting);
    const isPaintingFavourited = useAppStore((state) => state.isPaintingFavourited);

    var img = painting.imageFileName.toString();
    for (var i = 0; i < 6 - img.length; i++) {
        img = "0" + img;
    }

    useEffect(() => {
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/galleries/${painting.galleryID}`;
        fetch(url)
            .then(resp => resp.json())
            .then((data: Gallery[]) => setGallery(data[0]))
            .catch(err => console.error(err));
    }, [painting.galleryID]);

    useEffect(() => {
        const url = `https://comp4513-assignment1-4lpi.onrender.com/api/artists/${painting.artistID}`;
        fetch(url)
            .then(resp => resp.json())
            .then((data: Artist[]) => setArtist(data[0]))
            .catch(err => console.error(err));
    }, [painting.artistID]);

    useEffect(() => {
        if (painting.jsonAnnotations != null) {
            setPaintingColors(painting.jsonAnnotations);
        }
    }, [painting.jsonAnnotations]);

    console.log(`bg-[rgb(${paintingColors?.dominantColors[0].color.red}, ${paintingColors?.dominantColors[0].color.green}, ${paintingColors?.dominantColors[0].color.blue})]`);


    return (
        <Dialog open onOpenChange={(open) => {
            if (!open) setCurrentPopup(null);
        }}>
            <DialogContent className="grid h-1/2 grid-rows-[auto_minmax(0,1fr)] w-[50vw] max-w-none aspect-auto px-[5vw]">
                <DialogHeader className="flex items-center min-h-none">
                    <DialogTitle>{name}</DialogTitle>
                </DialogHeader>
                <div className="grid min-h-0 min-w-0 grid-cols-2 gap-6 overflow-hidden">
                    <div className="flex min-h-0 min-w-0 flex-col justify-between overflow-hidden rounded-lg bg-orange-50 p-4">
                        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden">
                            <img src={`https://res.cloudinary.com/funwebdev/image/upload/w_400/art/paintings/${img}`}
                                className="max-h-full max-w-full object-contain" />
                        </div>
                        <div className="flex shrink-0 flex-col items-center">
                            <p className="mb-1"><strong>Dominant Colors</strong></p>
                            {paintingColors ? <div className="flex flex-row">
                                {paintingColors.dominantColors.map((c, index) => {
                                    return <div key={index} className="border-1 w-10 aspect-square" title={c.shapeName ?? 'No name'}
                                        style={{ backgroundColor: `rgb(${c.color.red}, ${c.color.green}, ${c.color.blue})` }}>
                                    </div>
                                })}

                            </div> : <div>No colors</div>}
                        </div>
                    </div>
                    <div className="flex min-h-0 min-w-0 flex-col overflow-y-auto lg:overflow-x-hidden">
                        <div className="mb-6">
                            <div className="flex items-start gap-4 mb-2 justify-between">
                                <h2 className="text-xl font-bold">{painting.title}</h2>
                                <FavouriteButton item={painting} toggleFavourite={toggleFavouritePainting} isFavourited={isPaintingFavourited(painting)} tooltipPlacement="left" />
                            </div>
                            <p className="mb-1"><strong>{artist?.firstName ? artist?.firstName + " " + artist?.lastName : artist?.lastName}</strong></p>

                        </div>
                        <div className="mb-10 mr-2">
                            <p className="mb-1"><strong>Year of Work: </strong>{painting.yearOfWork}</p>
                            <p className="mb-1"><strong>Medium: </strong>{painting.medium}</p>
                            <p className="mb-1"><strong>Gallery: </strong>{gallery?.galleryName}</p>
                            <p className="mb-1"><strong>City: </strong>{gallery?.galleryCity}</p>
                            <p className="mb-1"><a className="text-blue-500 hover:underline" href={painting.museumLink || '#'} target="_blank" rel="noopener noreferrer">Museum Website</a></p>
                            <p className="mb-4 text-justify">{painting.description}</p>
                            <p className="mb-1 italic">{painting.copyrightText}</p>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default PaintingDetails;