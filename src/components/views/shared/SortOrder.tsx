import { Painting } from "@/components/types/Painting";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useMemo, useState } from "react";

interface SortOrderProps {
    name: string;
    paintings: Painting[];
    artistSort: boolean;
}

export function SortOrderFunction({ name, paintings, artistSort }: SortOrderProps) {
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

    const SortOrder = <div className="flex flex-row gap-4">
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

    return { SortOrder, orderedPaintings }
}