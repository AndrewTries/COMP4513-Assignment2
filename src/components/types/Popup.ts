// Interface for Popups (Dialogs)

interface IPopupProps {
    id?: number;
    name?: string | null;
}

type Popup = React.ReactElement<IPopupProps>;

export type { IPopupProps, Popup };