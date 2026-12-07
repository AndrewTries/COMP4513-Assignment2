import { Painting } from "../../types/Painting";
import { ScrollArea } from "@/components/ui/scroll-area";
import PaintingDetails from "@/components/dialogs/PaintingDetails";
import GetImage from "./GetImage";
import useAppStore from "@/hooks/providers";
import { useMemo, useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface PaintingGridProps {
    name: string;
    paintings: Painting[];
    artistSort: boolean;
    columns: string;
}

export const PaintingGrid = ({ name, paintings, artistSort, columns }: PaintingGridProps) => {
    const setCurrentPopup = useAppStore((state) => state.setCurrentPopup);
    const [sortOrder, setSortOrder] = useState<"title" | "year" | "artist">("title");
    const orderedPaintings = useMemo(() => {
        const sortedPaintings = [...paintings];

        if (sortOrder === "title") {
            return sortedPaintings.sort((a, b) => b.title.localeCompare(a.title));
        }
        if (sortOrder === "year") {
            return sortedPaintings.sort((a, b) =>
                Number(b.yearOfWork ?? 0) - Number(a.yearOfWork ?? 0)
            );
        }
        return sortedPaintings;
    }, [paintings, sortOrder]);

    return (
        <ScrollArea className='flex h-full w-full min-h-0 items-start'>
            <div className="flex flex-col gap-6 items-center p-4">
                <div className="flex flex-row gap-4">
                    <h2 className="text-lg font-bold">{name} Paintings</h2>
                    <div className="flex flex-row">
                        <DropdownMenu>
                            <DropdownMenuTrigger render={<Button variant="outline">Sort Order</Button>} />
                            <DropdownMenuContent className="w-40" align="start">
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel>Order</DropdownMenuLabel>
                                    <DropdownMenuItem onClick={() => setSortOrder("title")}>
                                        Title
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setSortOrder("year")}>
                                        Year
                                    </DropdownMenuItem>
                                    {artistSort ? <DropdownMenuItem onClick={() => setSortOrder("artist")}>
                                        Artist
                                    </DropdownMenuItem> : null}
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <div className={`grid w-full grid-cols-${columns} gap-4`}>
                    {orderedPaintings.map((painting) => {
                        return (
                            <div key={painting.paintingID} className="flex h-full w-full justify-center rounded-lg bg-orange-50 border border-orange-100 p-3">
                                <Button
                                    className="h-auto w-full flex-col whitespace-normal bg-orange-50 hover:bg-orange-100"
                                    onClick={() => setCurrentPopup(<PaintingDetails painting={painting} />)}
                                >
                                    <div className="flex flex-col gap-2 h-full justify-between ">
                                        <div className="flex h-full min-h-0 overflow-auto items-center cursor-pointer">
                                            <GetImage painting={painting} width={"220"} />
                                        </div>
                                        <div className="text-primary">
                                            <a className="font-semibold cursor-pointer hover:underline">{painting?.title}</a>
                                            <div className="font-sm">{painting?.yearOfWork}</div>
                                        </div>
                                    </div>
                                </Button>
                            </div>
                        )
                    })}
                </div>
            </div>
        </ScrollArea>
    )
}