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
import { useState } from "react";

const Favourites = ({ name = 'Favourites' }) => {
    const setFavouriteDisplayed = useAppStore((state) => state.setFavouriteDisplayed);
    const favouriteDisplayed = useAppStore((state) => state.favouriteDisplayed);
    const isFavouritesEmpty = useAppStore((state) => state.isFavouritesEmpty);
    const clearFavouriteList = useAppStore((state) => state.clearFavouriteList);
    const clearAllFavourites = useAppStore((state) => state.clearAllFavourites);
    const setCurrentPopup = useAppStore((state) => state.setCurrentPopup);
    const toggleShowPopup = useAppStore((state) => state.toggleShowPopup);

    // const [displayedFavourites, setFavouriteDisplayed] = useState<Display>();

    return (
        <Dialog>
            <DialogTrigger render={
                <Button disabled={!isFavouritesEmpty} className={`${navigationMenuTriggerStyle()} w-full justify-center hover:text-primary`}>Favourites</Button>
            } />
            <span className={`base-hover -translate-x-1/2 group-hover/favourite:opacity-100`}>View your favourites</span>
            <DialogContent className="grid h-1/2 min-h-0 w-[50vw] grid-rows-[auto_minmax(0,1fr)_auto] max-w-none aspect-auto px-[10vw]">
                <DialogHeader className="flex items-center">
                    <DialogTitle>{name}</DialogTitle>
                    <DialogDescription>
                        View and change your favourites here.
                        {/* Click save when you're done. */}
                    </DialogDescription>
                    <div>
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
                            <FavouriteList />
                        </div>
                    </ScrollArea>
                </div>
                <DialogFooter>
                    <div className="flex flex-row justify-center items-center w-full">
                        <Button onClick={() => clearAllFavourites()}>Clear All</Button>
                        <Button onClick={() => clearFavouriteList(favouriteDisplayed)}>Clear {favouriteDisplayed}</Button>
                    </div>
                </DialogFooter>
            </DialogContent>

        </Dialog>
    )
}

function Dial() {
    return (<DialogDescription>
        View and change your favourites here.
        {/* Click save when you're done. */}
    </DialogDescription>)
}

function GalleryList() {
    const favouriteGalleries = useAppStore((state) => state.favouriteGalleries);
    const toggleFavouriteGallery = useAppStore((state) => state.toggleFavouriteGallery);

    return favouriteGalleries.length == 0 ? <div className="flex justify-center">You have not favourited any Galleries</div> :
        <div className="w-full">
            {favouriteGalleries.map((gallery) => {
                return (
                    <div >
                        <div className="flex flex-row justify-between">
                            <div key={gallery.galleryId}>
                                {gallery.galleryName}
                            </div>
                            <FavouriteButton item={gallery} toggleFavourite={toggleFavouriteGallery} isFavourited={favouriteGalleries.includes(gallery)} tooltipPlacement="left" />
                        </div>
                        <Separator className="my-2" />
                    </div>
                )
            })}
        </div>
}

function ArtistList() {
    const favouriteArtists = useAppStore((state) => state.favouriteArtists);
    const toggleFavouriteArtist = useAppStore((state) => state.toggleFavouriteArtist);

    return favouriteArtists.length == 0 ? <div className="flex justify-center">You have not favourited any Artists</div> :
        <div className="w-full">
            {favouriteArtists.map((artist) => {
                return (
                    <div>
                        <div className="flex flex-row justify-between">
                            <div key={artist.artistId}>
                                {`${artist.firstName} ${artist.lastName}`}
                            </div>
                            <FavouriteButton item={artist} toggleFavourite={toggleFavouriteArtist} isFavourited={favouriteArtists.includes(artist)} tooltipPlacement="left" />
                        </div>
                        <Separator className="my-2" />
                    </div>
                )
            })}
        </div>
}

function PaintingList() {
    const favouritePaintings = useAppStore((state) => state.favouritePaintings);
    const toggleFavouritePainting = useAppStore((state) => state.toggleFavouritePainting);

    return favouritePaintings.length == 0 ? <div className="flex justify-center">You have not favourited any Paintings</div> :
        <div className="w-full">
            {favouritePaintings.map((painting) => {
                return (
                    <div className="flex flex-row justify-between">
                        <div key={painting.paintingID}>
                            {painting.title}</div>
                        <FavouriteButton item={painting} toggleFavourite={toggleFavouritePainting} isFavourited={favouritePaintings.includes(painting)} tooltipPlacement="left" />
                    </div>
                )
            })}
        </div>
}
function FavouriteList() {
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

export default Favourites;