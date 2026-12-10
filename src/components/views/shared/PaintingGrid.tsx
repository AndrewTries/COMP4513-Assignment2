import { Painting } from "../../types/Painting";
import { ScrollArea } from "@/components/ui/scroll-area";
import PaintingDetails from "@/components/dialogs/PaintingDetails";
import GetImage from "./GetImage";
import useAppStore from "@/hooks/providers";
import { Button } from "@/components/ui/button";
import { SortOrderFunction } from "./SortOrder";
import { usePaintingNavigation } from "../paintings/PaintingNavigation";
import { LoaderCircle } from "lucide-react";

interface PaintingGridProps {
    name: string;
    paintings: Painting[];
    artistSort: boolean;
    sortByTitle: boolean;
    columnCount: number;
    width: string;
}

// TODO This commented out code retains the functionality of "grid-cols-${columnCount}" for some reason. 
// TODO If I remove it, it only renders one column, ignoring the prop. I have no idea what's happening as it's commented and not being called.
// TODO Please enlighten me if you know.
// const gridColumnClasses: Record<PaintingGridProps["columnCount"], string> = {
//     "2": "grid-cols-2",
//     "3": "grid-cols-3",
// };

// Displays a sorted grid of painting cards.
export const PaintingGrid = ({ name, paintings, artistSort, sortByTitle, columnCount, width }: PaintingGridProps) => {
    const setCurrentPopup = useAppStore((state) => state.setCurrentPopup);
    const { SortOrder, orderedPaintings } = SortOrderFunction({ name, paintings, artistSort, sortByTitle });
    const { PaintingNavigation, paintingGroup } = usePaintingNavigation({ paintings: orderedPaintings, columnCount: columnCount });

    return (
        <div className="flex w-full flex-col">
            <ScrollArea className='flex h-full w-full min-h-0 items-start'>
                <div className="flex flex-col gap-6 items-center p-4 h-full">
                    {SortOrder}
                    {paintingGroup.length != 0 ? <div>
                        <div className={`grid w-full gap-4 grid-cols-${columnCount}`}>
                            {paintingGroup?.map((painting) => {
                                return (
                                    <div key={painting.paintingId} className="flex h-full w-full justify-center rounded-lg bg-orange-50 border border-orange-100 p-3">
                                        <Button
                                            className="h-auto w-full flex-col whitespace-normal bg-orange-50 hover:bg-orange-100"
                                            onClick={() => setCurrentPopup(<PaintingDetails painting={painting} />)}
                                        >
                                            <div className="flex flex-col gap-2 h-full justify-between ">
                                                <div className="flex h-full min-h-0 overflow-auto items-center cursor-pointer">
                                                    <GetImage painting={painting} width={width} />
                                                </div>
                                                <div className="text-primary">
                                                    <p className="text-lg font-bold cursor-pointer italic">{painting.artists.fullName}</p>
                                                    <a className="font-semibold text-md cursor-pointer hover:underline">{painting.title}, {painting.yearOfWork}</a>
                                                    {name == "Matched" ?
                                                        <div className="flex flex-row w-full items-center pt-2 px-10 justify-center divide-x-2 divide-gray-700 dive">
                                                            <div className="font-sm text-balance pr-2 flex-initial">{painting.medium}</div>
                                                            <div className="font-sm pl-2 shrink-0">{`${painting.width} x ${painting.height}`}</div>
                                                        </div> : null}
                                                </div>
                                            </div>
                                        </Button>
                                    </div>
                                )
                            })}
                        </div>
                    </div> : <div className="flex h-full w-full items-center justify-center">
                        <LoaderCircle className="h-20 w-20 animate-spin" />
                    </div>}
                </div>
            </ScrollArea>
            <div className="py-2">{name == "Matched" ? PaintingNavigation : null}</div>
        </div>
    )
}