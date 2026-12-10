import { useEffect } from "react";
import { Painting } from "../../types/Painting";
import useAppStore from "@/hooks/providers";
import { LoaderCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { PaintingGrid } from "../shared/PaintingGrid";
import { usePaintingFilter } from "./PaintingFilter";
import { FetchPaintings } from "../shared/FetchPaintings";

// Loads paintings and combines the filter with the matching painting grid.
export const PaintingLayout = ({ name = "Painting Filter" }) => {
    const paintings = useAppStore((state) => state.paintings);
    const setPaintings = useAppStore((state) => state.setPaintings);
    const { PaintingFilter, filteredPaintings } = usePaintingFilter();

    // Retrieves and sets paintings. API includes the artist and gallery fields for the painting aswell. 
    useEffect(() => {
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/paintings/sort/year/limit/0';
        if (paintings.length <= 0) {
            fetch(url)
                .then(resp => resp.json())
                .then(async (data: Painting[]) => {
                    const newData = await FetchPaintings(data);
                    setPaintings(newData);
                })
                .catch(err => console.error(err));
        }
    }, [paintings.length, setPaintings]);


    return (
        <div className="h-full min-h-0">
            {
                paintings.length != 0 ?
                    <div className="flex h-full min-h-0 flex-row w-full gap-4">
                        <div className="basis-1/6 flex h-full p-6">
                            {PaintingFilter}
                        </div>
                        <Separator className="" orientation="vertical" />
                        {filteredPaintings !== undefined && filteredPaintings.length === 0 ? (
                            <div className="flex h-full w-full items-center justify-center">
                                No paintings found for filter selection.
                            </div>
                        ) : (
                            <PaintingGrid name="Matched" paintings={filteredPaintings ?? paintings} artistSort={true} sortByTitle={false} columnCount={3} width={"400"} />
                        )}
                    </div> :
                    <div className="flex h-full items-center justify-center">
                        <LoaderCircle className="h-20 w-20 animate-spin" />
                    </div>
            }
        </div>
    )
}