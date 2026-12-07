import Gallery from "../../types/Gallery";
import { Sidebar, SidebarContent, SidebarGroup, SidebarHeader, SidebarMenuButton, SidebarMenuItem } from "../../ui/sidebar";
import Artist from "../../types/Artist";
import { Button } from "@base-ui/react";
import { ScrollArea } from "../../ui/scroll-area";
import { Display } from "@/components/types/View";
import useAppStore from "@/hooks/providers";

export const AppSideBar = (listType: Display) => {
    var itemList = listType === Display.Gallery ? useAppStore((state) => state.galleries) : useAppStore((state) => state.artists);
    return (
        <ScrollArea className='h-72 items-start w-1/6'>
            {itemList.map((item) => {
                const key = "galleryName" in item
                    ? item.galleryId
                    : item.artistId;
                const itemName = "galleryName" in item
                    ? item.galleryName
                    : `${item.firstName} ${item.lastName}`;

                console.log(key);

                return (
                    <div key={key}>
                        <Button onClick={() => useAppStore((state) => listType === Display.Gallery ? state.setGallery(item as Gallery) : state.setArtist(item as Artist))}>
                            {itemName}
                        </Button>
                    </div>
                )
            })}
        </ScrollArea>
    )
}