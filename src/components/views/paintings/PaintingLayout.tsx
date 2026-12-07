import { useEffect, useState } from "react";
import { Painting } from "../../types/Painting";
import useAppStore from "@/hooks/providers";
import { PaintingInfo } from "./PaintingInfo";
import PaintingFilter from "./PaintingFilter";
import { LoaderCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { PaintingGrid } from "../shared/PaintingGrid";

export const PaintingLayout = ({ name = "Painting Filter" }) => {
    const paintings = useAppStore((state) => state.paintings);
    const setPaintings = useAppStore((state) => state.setPaintings);

    useEffect(() => {
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/paintings/sort/year/limit/0';
        if (paintings.length <= 0) {
            fetch(url)
                .then(resp => resp.json())
                .then(data => { console.log(data); setPaintings(data); })
                .catch(err => console.error(err));
        }
    }, []);

    return (
        <div className="h-full min-h-0">
            {
                paintings.length != 0 ?
                    <div className="flex h-full min-h-0 flex-row w-full gap-4">
                        <div className="basis-1/6 flex h-full p-6">
                            <PaintingFilter />
                        </div>
                        <Separator className="" orientation="vertical" />

                        {<PaintingGrid name="Matched" paintings={paintings ?? []} artistSort={true} columns={"3"} />
                        }
                    </div> :
                    <div className="flex h-full items-center justify-center">
                        <LoaderCircle className="h-20 w-20 animate-spin" />
                    </div>
            }
        </div>
    )
}