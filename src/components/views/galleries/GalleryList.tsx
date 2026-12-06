import { Button } from "@base-ui/react";
import { ScrollArea } from "../../ui/scroll-area";
import useAppStore from "@/hooks/providers";

export const GalleryList = () => {
    const galleries = useAppStore((state) => state.galleries);
    const setGallery = useAppStore((state) => state.setGallery);
    return (
        <ScrollArea className='h-full min-h-0 items-start w-1/6 rounded-md border'>
            <div className="p-4">
                <h2 className="mb-4 text-md leading-none font-medium font-bold">Gallery List</h2>
                {galleries.map((gallery) => {
                    return (
                        <div key={gallery.galleryId}>
                            <Button className="cursor-pointer" onClick={() => setGallery(gallery)}>
                                {gallery.galleryName}
                            </Button>
                        </div>
                    )
                })}
            </div>
        </ScrollArea>
    )
}