import Gallery from "../../types/Gallery";
import { useEffect } from "react";
import { LoaderCircle } from "lucide-react";
import 'leaflet/dist/leaflet.css';
import GalleryInfo from "./GalleryInfo";
import useAppStore from "@/hooks/providers";
import { GalleryList } from "./GalleryList";
import { Separator } from "@/components/ui/separator";
import GalleryPaintings from "./GalleryPaintings";


// Main landing page for the gallery view.
const GalleryLayout = ({ name = "Galleries" }) => {
    const galleries = useAppStore((state) => state.galleries);
    const setGalleries = useAppStore((state) => state.setGalleries);
    const gallery = useAppStore((state) => state.gallery);

    // Retrieves all galleries and sets them in state management
    useEffect(() => {
        if (galleries.length > 0) return;
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/galleries';
        fetch(url)
            .then(resp => resp.json())
            .then((data: Gallery[]) => setGalleries(data))
            .catch(err => console.error(err));
    }, [galleries.length, setGalleries]);

    return (
        <div className="h-full min-h-0">
            {
                galleries.length != 0 ?
                    <div className="flex h-full min-h-0 flex-row w-full gap-4">
                        <div className="basis-1/6 flex h-full">
                            <GalleryList />
                            <Separator className="" orientation="vertical" />
                        </div>
                        {
                            gallery ?
                                <div className="flex flex-row gap-4 basis-5/6 ">
                                    <div className="basis-3/5 flex h-full">
                                        <GalleryInfo />
                                    </div>
                                    <div className="basis-2/5 flex h-full">
                                        <Separator className="" orientation="vertical" />
                                        <GalleryPaintings />
                                    </div>
                                </div> :
                                <div className="basis-5/6 flex h-full w-full items-center justify-center">
                                    <div className="">Select a gallery to see more</div>
                                </div>
                        }
                    </div> :
                    <div className="flex h-full items-center justify-center">
                        <LoaderCircle className="h-20 w-20 animate-spin" />
                    </div>
            }
        </div>
    )
}

export default GalleryLayout;