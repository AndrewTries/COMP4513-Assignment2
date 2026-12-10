import { Painting } from "@/components/types/Painting";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useMemo, useState } from "react";

interface SortOrderProps {
    name: string;
    paintings: Painting[];
    artistSort: boolean;
    sortByTitle: boolean;
}

// Element for sorting paintings by the given sort type and returns the matching sort dropdown.
export function SortOrderFunction({ name, paintings, artistSort, sortByTitle }: SortOrderProps) {
    const [sortOrder, setSortOrder] = useState<"title" | "year" | "artist">(sortByTitle ? "title" : "year");

    // used useMemo instead of useState because it prevents repeated filtering of the list during renders
    const orderedPaintings = useMemo(() => {
        const sortedPaintings = [...paintings];

        if (sortOrder === "title") {
            return sortedPaintings.sort((a, b) => a.title.localeCompare(b.title));
        }
        if (sortOrder === "artist") {
            return sortedPaintings.sort((a, b) => (a.artists?.fullName ?? '').localeCompare(b.artists.fullName ?? ''));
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