import { Button } from "@/components/ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import useAppStore from "@/hooks/providers";
import { href, Link } from "react-router";

// Displays all galleries and updates the selected gallery.
export const GalleryList = () => {
    const galleries = useAppStore((state) => state.galleries);
    const setGallery = useAppStore((state) => state.setGallery);
    return (
        <ScrollArea className='flex h-full w-full min-h-0 items-start'>
            <div className="p-4 flex flex-col items-start">
                <h2 className="mb-4 text-md leading-none font-medium font-bold pl-2">Gallery List</h2>
                {galleries.map((gallery) => {
                    return (
                        <div key={gallery.galleryId} className="flex w-full">
                            <Button key={gallery.galleryId} className="cursor-pointer justify-start w-full flex bg-text-primary text-red hover:bg-gray-100" onClick={() => setGallery(gallery)}>
                                <Link to={href(`/galleries/${gallery.galleryId}`)}>
                                    {gallery.galleryName}
                                </Link>
                            </Button>
                        </div>
                    )
                })}
            </div>
        </ScrollArea>
    )
}