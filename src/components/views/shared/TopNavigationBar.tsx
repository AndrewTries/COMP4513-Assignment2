import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { View } from "../../types/View";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Button } from "@/components/ui/button";
import useAppStore from "@/hooks/providers";
import Favourites from "@/components/dialogs/Favourites";
import AboutUs from "@/components/dialogs/AboutUs";
import { href, Link } from "react-router";
import logo from "@/assets/paintbrush.png";

const TopNavigationBar = (props: { views: View[] }) => {
    const currentView = useAppStore((state) => state.currentView);
    return (
        <NavigationMenu className="sticky top-0 w-full max-w-none max-h-16 h-16 shrink-0 bg-primary text-primary-foreground z-50">
            <NavigationMenuList className="w-full h-full justify-between flex">
                <NavigationMenuItem className="w-1/18 flex justify-center h-full items-center">
                    <Avatar className="h-5/7 w-auto aspect-[4/3] group/logo">
                        <div className="relative inline-block">
                            <AvatarImage src={logo} alt="Logo" />
                            <span className="base-hover -translate-x-1/4 group-hover/logo:opacity-100">I made this!</span>
                        </div>
                        <AvatarFallback>Logo</AvatarFallback>
                    </Avatar>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-11/18 flex justify-center font-bold"><div>Art Dashboard - {currentView?.props.name ?? "Galleries"}</div></NavigationMenuItem>
                <div className="w-6/18 flex">
                    <ViewNav views={props.views} />
                    <PopupNav />
                </div>
            </NavigationMenuList >
        </NavigationMenu >
    );
}

// Renders the main view and popup navigation controls.
function ViewNav({ views }: { views: View[] }) {
    const setCurrentView = useAppStore((state) => state.setCurrentView);
    const currentView = useAppStore((state) => state.currentView);
    return <NavigationMenuList >
        {views.map((view, index) =>
            <NavigationMenuItem className="group/view" key={index}>
                <div className="relative inline-block">
                    <Button className={`${navigationMenuTriggerStyle()} w-full justify-center hover:text-primary hover:cursor-pointer`}
                        onClick={() => setCurrentView(view)}
                        style={{ textDecoration: `${currentView?.props.name === view.props.name ? 'underline' : ''}` }}>
                        <Link to={href(`/${view.props.name?.toLowerCase()}`)}>
                            {view.props.name}
                        </Link>
                    </Button>
                    <span className={`base-hover -translate-x-1/2 group-hover/view:opacity-100`}>{
                        `Browse ${view.props.name}`}
                    </span>
                </div>
            </NavigationMenuItem>
        )}
    </NavigationMenuList>
}

function PopupNav() {
    return <NavigationMenuList>
        <NavigationMenuItem className="group/favourite" key={0}>
            <div className="relative inline-block">
                <Favourites />
            </div>
        </NavigationMenuItem>
        <NavigationMenuItem className="group/about" key={1}>
            <div className="relative inline-block">
                <AboutUs />
            </div>
        </NavigationMenuItem>
    </NavigationMenuList>
}

export { TopNavigationBar }
