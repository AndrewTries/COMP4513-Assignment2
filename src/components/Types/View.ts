interface ViewProps {
    id?: number;
    name?: string | null;
}

type View = React.ReactElement<ViewProps>;

export type { ViewProps, View };