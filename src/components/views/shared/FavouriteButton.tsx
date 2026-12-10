import Artist from "@/components/types/Artist"
import Gallery from "@/components/types/Gallery"
import { Painting } from "@/components/types/Painting"
import { Button } from "@/components/ui/button"
import { StarIcon } from "lucide-react"

interface FavouriteButtonProps<T extends Gallery | Artist | Painting> {
    item: T;
    toggleFavourite: (item: T) => void;
    isFavourited: boolean;
    tooltipPlacement?: "below" | "left";
};

// Reusable star button for adding or removing an item from favourites.
export const FavouriteButton = <T extends Gallery | Artist | Painting>({ item, toggleFavourite, isFavourited, tooltipPlacement = "below" }: FavouriteButtonProps<T>) => {
    const tooltipPosition = tooltipPlacement === "left"
        ? "right-full top-1/2 mr-2 -translate-y-1/2"
        : "left-1/2 top-full mt-2 -translate-x-1/4";

    return (
        <div className="relative flex group/favourite">
            <Button type="button" variant="ghost" size="icon"
                onClick={() => toggleFavourite(item!)} className="size-7">
                <StarIcon
                    className={`size-5 ${isFavourited
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                />
            </Button>
            <span className={`absolute z-50 whitespace-nowrap rounded bg-gray-800 px-2 py-1 text-sm text-white opacity-0 transition-opacity pointer-events-none group-hover/favourite:opacity-100 ${tooltipPosition}`}>
                {isFavourited ? "Remove from favourites" : "Add to favourites"}
            </span>
        </div>
    )
}