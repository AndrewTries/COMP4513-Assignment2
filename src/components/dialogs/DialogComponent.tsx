import { ReactElement } from "react";
import { Popup, IPopupProps } from "../types/Popup";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { navigationMenuTriggerStyle } from "../ui/navigation-menu";

const DialogComponent = ({ name = 'Dialog' }, content: React.JSX.Element) => {
    return (<Dialog>
        <DialogTrigger render={
            <Button className={`${navigationMenuTriggerStyle()} w-full justify-center hover:text-primary`}>Favourites</Button>
        } />
        <span className={`base-hover -translate-x-1/2 group-hover/favourite:opacity-100`}>View your favourites</span>
        <DialogContent className="h-1/2 w-[50vw] max-w-none aspect-auto grid">
        </DialogContent>

    </Dialog>)
}

export default DialogComponent;