interface IViewProps {
    id?: number;
    name?: string | null;
    favourites?: any[];
    setFavourites?: (favourites: any[]) => void;
}

type View = React.ReactElement<IViewProps>;

export enum Display {
    Gallery = "Galleries",
    Artist = "Artists",
    Painting = "Paintings"
}

export type { IViewProps, View };