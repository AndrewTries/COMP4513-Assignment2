import Gallery from "../types/Gallery";
import { useState, useEffect } from "react";
import { ViewProps } from "../types/View";
import { Button } from "@/components/ui/button"
import GalleryInfo from "../ui/gallery-info";

interface GalleriesProps extends ViewProps {
}

const Galleries = ({ id = 1, name = 'Galleries' }: GalleriesProps) => {

    const [galleries, setGalleries] = useState<Gallery[]>([]);
    const [gallery, setGallery] = useState<Gallery | null>(null);

    useEffect(() => {
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/galleries';
        if (galleries.length <= 0) {
            fetch(url)
                .then(resp => resp.json())
                .then(data => { console.log(data); setGalleries(data); })
                .catch(err => console.error(err));
        }
    }, []);

    return (
        <div>
            <h1>{name}</h1>,
            <div className="flex flex-col md:flex-row">
                <div>{galleries.map((gallery) => (
                    <div key={gallery.galleryId}>
                        <Button onClick={() => setGallery(gallery)}>
                            {gallery.galleryName}
                        </Button>
                    </div>
                ))}
                </div>
                <div><GalleryInfo gallery={gallery ?? galleries[0]} /></div>
            </div>
        </div>
    )
}

export default Galleries;