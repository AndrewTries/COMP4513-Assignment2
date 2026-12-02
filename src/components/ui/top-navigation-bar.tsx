import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Galleries from "../views/Galleries"
import PaintingFilter from "../views/PaintingFilter"
import Artists from "../views/Artists"
import { useState } from "react";
import { View } from "../types/View";

export function TopNavigationBar(props: { views: View[]; setCurrentView: (view: View) => void }) {
    return (
        <NavigationMenu className="w-full max-w-none">
            <NavigationMenuList className="w-full justify-between">
                {props.views.map((view) => <NavigationMenuItem key={props.views.indexOf(view)} className="flex-1">
                    <NavigationMenuLink className={`${navigationMenuTriggerStyle()} w-full justify-center`} onClick={() => props.setCurrentView(view)} >
                        {view.props.name}
                    </NavigationMenuLink>
                </NavigationMenuItem>)}
            </NavigationMenuList>
        </NavigationMenu>
    )
}
