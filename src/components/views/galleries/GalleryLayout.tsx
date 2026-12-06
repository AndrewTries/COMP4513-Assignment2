import Gallery from "../../types/Gallery";
import { useEffect } from "react";
import { LoaderCircle, LoaderCircleIcon } from "lucide-react";
import 'leaflet/dist/leaflet.css';
import GalleryInfo from "./GalleryInfo";
import useAppStore from "@/hooks/providers";
import { GalleryList } from "./GalleryList";


const GalleryLayout = ({ name = "Galleries" }) => {
    var galleries = useAppStore((state) => state.galleries);
    const setGalleries = useAppStore((state) => state.setGalleries);
    const gallery = useAppStore((state) => state.gallery);

    useEffect(() => {
        if (galleries == null) return;
        if (galleries.length != 0) return;
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/galleries';
        fetch(url)
            .then(resp => resp.json())
            .then(data => { console.log(data); setGalleries(data); galleries = data as Gallery[] })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="h-full min-h-0">
            <div className="h-full min-h-0">{galleries.length != 0 ? <div className="flex h-full min-h-0 flex-row w-full">
                {<GalleryList />}
                {gallery ? <GalleryInfo /> : <div className="min-h-0 flex-1 overflow-auto">Select gallery to see more</div>}
            </div> : <div className="flex h-full items-center justify-center"><LoaderCircle className="h-20 w-20 animate-spin" /></div>}
            </div>
        </div>
    )
}

export default GalleryLayout;