import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import useAppStore from "@/hooks/providers";
import { navigationMenuTriggerStyle } from "../ui/navigation-menu";
import { ScrollArea } from "../ui/scroll-area";
import { ButtonGroup } from "../ui/button-group"
import { Button } from "../ui/button";
import { Display } from "../types/View";
import { FavouriteButton } from "../views/shared/FavouriteButton";
import { Separator } from "../ui/separator";
import Gallery from "../types/Gallery";
import Artist from "../types/Artist";
import { Painting } from "../types/Painting";
import { IPopupProps } from "../types/Popup";

interface FavouriteProps extends IPopupProps { }

// Favourite dialog. Displays all favourite lists and allows use to clear lists. Disabled if no favourites are present.
const Favourites = ({ name = 'Favourites' }: FavouriteProps) => {
    const setFavouriteDisplayed = useAppStore((state) => state.setFavouriteDisplayed);
    const favouriteDisplayed = useAppStore((state) => state.favouriteDisplayed);
    const isFavouritesEmpty = useAppStore((state) => state.isFavouritesEmpty);
    const clearFavouriteList = useAppStore((state) => state.clearFavouriteList);
    const clearAllFavourites = useAppStore((state) => state.clearAllFavourites);

    return (
        <Dialog>
            <DialogTrigger render={
                // Dialog is disabled until any of the favourite lists have an item. Re-disables if no list have a favourite.
                <Button disabled={isFavouritesEmpty} className={`${navigationMenuTriggerStyle()} w-full justify-center hover:text-primary`}>{name}</Button>
            } />
            <span className={`base-hover -translate-x-1/2 group-hover/favourite:opacity-100`}>View your favourites</span>
            <DialogContent className="grid h-1/2 min-h-0 w-[50vw] grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-y-auto">
                <DialogHeader className="flex items-center">
                    <DialogTitle>{name}</DialogTitle>
                    <DialogDescription>
                        View and change your favourites here.
                    </DialogDescription>
                    <div>
                        {/* Button set that switches which list is being shown */}
                        <ButtonGroup>
                            <Button variant="outline" className={favouriteDisplayed === Display.Gallery ? "bg-gray-200" : ""} onClick={() => setFavouriteDisplayed(Display.Gallery)}>Galleries</Button>
                            <Button variant="outline" className={favouriteDisplayed === Display.Artist ? "bg-gray-200" : ""} onClick={() => setFavouriteDisplayed(Display.Artist)}>Artists</Button>
                            <Button variant="outline" className={favouriteDisplayed === Display.Painting ? "bg-gray-200" : ""} onClick={() => setFavouriteDisplayed(Display.Painting)}>Paintings</Button>
                        </ButtonGroup>
                    </div>
                </DialogHeader>
                <div className="flex min-h-0 justify-center items-start">
                    <ScrollArea className='h-full min-h-0 w-1/2'>
                        <div className="p-4 flex justify-center items-center h-full w-full">
                            <FavouriteSwitch />
                        </div>
                    </ScrollArea>
                </div>
                <DialogFooter>
                    <div className="flex flex-row justify-center items-center w-full">
                        {/* Clears all favourite lists and disables favourite nav button */}
                        <Button onClick={() => clearAllFavourites()}>Clear All</Button>
                        {/* Clears favourite list for current list on screen */}
                        <Button onClick={() => clearFavouriteList(favouriteDisplayed)}>Clear {favouriteDisplayed}</Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function FavouriteSwitch() {
    const favouriteDisplayed = useAppStore((state) => state.favouriteDisplayed);
    switch (favouriteDisplayed) {
        case Display.Gallery:
            return <GalleryList />;
        case Display.Artist:
            return <ArtistList />;
        default:
            return <PaintingList />;
    }
}

// Generic interface for favourite listing to reduce code duplication
interface FavouriteListProps<T extends Gallery | Artist | Painting> {
    name: string;
    favouriteList: T[];
    toggleFavourite: (item: T) => void
}

// Create favourite lists
function FavouriteList<T extends Gallery | Artist | Painting>({ name, favouriteList, toggleFavourite }: FavouriteListProps<T>) {
    const favourites = favouriteList;
    return favouriteList.length == 0 ? <div className="flex justify-center">You have not favourited any {name}</div> :
        <div className="w-full">
            {favouriteList.map((item) => {
                const key = "galleryName" in item ? item.galleryId : "artistId" in item ? item.artistId : (item as Painting).paintingId;
                const label = "galleryName" in item ? item.galleryName : "fullName" in item ? item.fullName : (item as Painting).title;
                return (
                    <div key={key}>
                        <div className="flex flex-row justify-between">
                            <div>
                                {label}
                            </div>
                            <FavouriteButton item={item} toggleFavourite={toggleFavourite} isFavourited={favourites.includes(item)} tooltipPlacement="left" />
                        </div>
                        <Separator className="my-2" />
                    </div>
                )
            })}
        </div>
}

function GalleryList() {
    const favouriteGalleries = useAppStore((state) => state.favouriteGalleries);
    const toggleFavouriteGallery = useAppStore((state) => state.toggleFavouriteGallery);
    return <FavouriteList name={'galleries'} favouriteList={favouriteGalleries} toggleFavourite={toggleFavouriteGallery} />
}

function ArtistList() {
    const favouriteArtists = useAppStore((state) => state.favouriteArtists);
    const toggleFavouriteArtist = useAppStore((state) => state.toggleFavouriteArtist);
    return <FavouriteList name={'artists'} favouriteList={favouriteArtists} toggleFavourite={toggleFavouriteArtist} />
}

function PaintingList() {
    const favouritePaintings = useAppStore((state) => state.favouritePaintings);
    const toggleFavouritePainting = useAppStore((state) => state.toggleFavouritePainting);
    return <FavouriteList name={'paintings'} favouriteList={favouritePaintings} toggleFavourite={toggleFavouritePainting} />

}

export default Favourites;