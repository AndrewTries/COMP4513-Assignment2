// Interface for Views
interface IViewProps {
    id?: number;
    name?: string | null;
    favourites?: any[];
    setFavourites?: (favourites: any[]) => void;
}

type View = React.ReactElement<IViewProps>;

// Enum for main views to make comparisons easier
export enum Display {
    Gallery = "Galleries",
    Artist = "Artists",
    Painting = "Paintings"
}

export type { IViewProps, View };