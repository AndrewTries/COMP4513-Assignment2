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

const Favourites = ({ name = 'Favourites' }) => {
    const setFavouriteDisplayed = useAppStore((state) => state.setFavouriteDisplayed);
    const favouriteDisplayed = useAppStore((state) => state.favouriteDisplayed);

    const setCurrentPopup = useAppStore((state) => state.setCurrentPopup);
    const toggleShowPopup = useAppStore((state) => state.toggleShowPopup);

    return (
        <Dialog>
            <DialogTrigger render={
                <Button className={`${navigationMenuTriggerStyle()} w-full justify-center hover:text-primary`}>Favourites</Button>
            } />
            <span className={`base-hover -translate-x-1/2 group-hover/favourite:opacity-100`}>View your favourites</span>
            <DialogContent className="h-1/2 w-[50vw] max-w-none aspect-auto grid px-[10vw]">
                <DialogHeader className="flex items-center min-h-none">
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
                <div className="flex justify-center items-start">
                    <ScrollArea className='h-full min-h-0 items-start w-1/2'>
                        <div className="p-4">
                            <FavouriteList />
                        </div>
                    </ScrollArea>
                </div>
                {/* <DialogFooter></DialogFooter> */}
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
    const isGalleryFavourited = useAppStore((state) => state.isGalleryFavourited);

    return favouriteGalleries.length == 0 ? <div className="flex justify-center">You have not favourited any Galleries</div> :
        <div>
            {favouriteGalleries.map((gallery) => {
                return (
                    <div>
                        <div className="flex flex-row justify-between">
                            <div key={gallery.galleryId}>
                                {gallery.galleryName}
                            </div>
                            <FavouriteButton item={gallery} toggleFavourite={toggleFavouriteGallery} isFavourited={isGalleryFavourited(gallery)} tooltipPlacement="left" />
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
    const isArtistFavourited = useAppStore((state) => state.isArtistFavourited);

    return favouriteArtists.length == 0 ? <div className="flex justify-center">You have not favourited any Artists</div> :
        <div>
            {favouriteArtists.map((artist) => {
                return (
                    <div>
                        <div className="flex flex-row justify-between">
                            <div key={artist.artistID}>
                                {`${artist.firstName} ${artist.lastName}`}
                            </div>
                            <FavouriteButton item={artist} toggleFavourite={toggleFavouriteArtist} isFavourited={isArtistFavourited(artist)} tooltipPlacement="left" />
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
    const isPaintingFavourited = useAppStore((state) => state.isPaintingFavourited);

    return favouritePaintings.length == 0 ? <div className="flex justify-center">You have not favourited any Paintings</div> :
        <div>
            {favouritePaintings.map((painting) => {
                return (
                    <div className="flex flex-row justify-between">
                        <div key={painting.paintingID}>
                            {painting.title}</div>
                        <FavouriteButton item={painting} toggleFavourite={toggleFavouritePainting} isFavourited={isPaintingFavourited(painting)} tooltipPlacement="left" />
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