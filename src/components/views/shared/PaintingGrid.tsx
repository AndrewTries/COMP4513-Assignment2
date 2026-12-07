import { Painting } from "../../types/Painting";
import { ScrollArea } from "@/components/ui/scroll-area";
import PaintingDetails from "@/components/dialogs/PaintingDetails";
import GetImage from "./GetImage";
import useAppStore from "@/hooks/providers";
import { Button } from "@/components/ui/button";
import { SortOrderFunction } from "./SortOrder";

interface PaintingGridProps {
    name: string;
    paintings: Painting[];
    artistSort: boolean;
    columns: string;
    width: string;
}

// TODO This commented out code retains the functionality of "grid-cols-${columns}" for some reason. 
// TODO If I remove it, it only renders one column, ignoring the prop. I have no idea what's happening as it's commented and not being called.
// TODO Please enlighten me if you know.
// const gridColumnClasses: Record<PaintingGridProps["columns"], string> = {
//     "2": "grid-cols-2",
//     "3": "grid-cols-3",
// };

export const PaintingGrid = ({ name, paintings, artistSort, columns, width }: PaintingGridProps) => {
    const setCurrentPopup = useAppStore((state) => state.setCurrentPopup);
    const { SortOrder, orderedPaintings } = SortOrderFunction({ name, paintings, artistSort });

    return (
        <ScrollArea className='flex h-full w-full min-h-0 items-start'>
            <div className="flex flex-col gap-6 items-center p-4">
                {SortOrder}
                <div>
                    <div className={`grid w-full gap-4 grid-cols-${columns}`}>
                        {orderedPaintings.map((painting) => {
                            return (
                                <div key={painting.paintingID} className="flex h-full w-full justify-center rounded-lg bg-orange-50 border border-orange-100 p-3">
                                    <Button
                                        className="h-auto w-full flex-col whitespace-normal bg-orange-50 hover:bg-orange-100"
                                        onClick={() => setCurrentPopup(<PaintingDetails painting={painting} />)}
                                    >
                                        <div className="flex flex-col gap-2 h-full justify-between ">
                                            <div className="flex h-full min-h-0 overflow-auto items-center cursor-pointer">
                                                <GetImage painting={painting} width={width} />
                                            </div>
                                            <div className="text-primary">
                                                <a className="font-semibold cursor-pointer hover:underline">{painting?.title}</a>
                                                <div className="font-sm">{painting?.yearOfWork}</div>
                                                {name == "Matched" ?
                                                    <div>
                                                        <div className="font-sm">{painting?.medium}</div>
                                                        <div className="font-sm">{`${painting?.width} x ${painting?.height}`}</div>
                                                    </div> : null}
                                            </div>
                                        </div>
                                    </Button>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </ScrollArea>
    )
}