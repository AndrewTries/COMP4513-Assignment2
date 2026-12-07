import PaintingDetails from "@/components/dialogs/PaintingDetails";
import { Painting } from "@/components/types/Painting";
import { Button } from "@/components/ui/button";
import useAppStore from "@/hooks/providers";
import { StarIcon } from "lucide-react";

export const PaintingInfo = () => {
    const paintings = useAppStore((state) => state.paintings);
    const toggleFavouritePainting = useAppStore((state) => state.toggleFavouritePainting);
    const setCurrentPopup = useAppStore((state) => state.setCurrentPopup);

    return (
        <div className="h-full min-h-0 w-5/6 overflow-auto">
            {paintings.map((painting) => {
                return (
                    <div key={painting.paintingID}>
                        <div className="p-4">
                            <h2 className="text-xl font-bold mb-2">{painting?.title}</h2>
                            <Button onClick={() => setCurrentPopup(<PaintingDetails painting={painting} />)}>Details</Button>
                        </div>
                        <div>
                            <Button variant="outline" size="icon" onClick={() => toggleFavouritePainting(painting!)}>
                                <StarIcon />
                            </Button>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}