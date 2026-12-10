import Artist from '@/components/types/Artist';
import Gallery from '@/components/types/Gallery';
import { Painting } from '@/components/types/Painting';
import type { Popup } from '@/components/types/Popup';
import { Display, View } from '@/components/types/View';
import { create } from 'zustand'

/* I decided to use Zustand for state providing because the native state management system via prop passing is tedious. 
I am used to Flutter Riverpod (Mobile development) which allows for state providing in a similar way to Zustand. */

// interface of all state providers. I was considering different files but this simplified things.
interface AppState {
    currentView: View | null;
    setCurrentView: (view: View) => void;

    currentPopup: Popup | null;
    setCurrentPopup: (popup: Popup | null) => void;

    showPopup: boolean;
    toggleShowPopup: () => void;

    favouriteGalleries: Gallery[];
    setFavouriteGalleries: (favouriteGalleries: Gallery[]) => void;

    favouriteArtists: Artist[];
    setFavouriteArtists: (favouriteArtists: Artist[]) => void;

    favouritePaintings: Painting[];
    setFavouritePaintings: (favouritePaintings: Painting[]) => void;

    favouriteDisplayed: Display;
    setFavouriteDisplayed: (list: Display) => void;

    galleries: Gallery[];
    setGalleries: (galleries: Gallery[]) => void;

    gallery: Gallery | null;
    setGallery: (gallery: Gallery) => void;


    artists: Artist[];
    setArtists: (artists: Artist[]) => void;

    artist: Artist | null;
    setArtist: (artist: Artist) => void;


    paintings: Painting[];
    setPaintings: (paintings: Painting[]) => void;

    toggleFavouriteGallery: (item: Gallery) => void;
    toggleFavouriteArtist: (item: Artist) => void;
    toggleFavouritePainting: (item: Painting) => void;

    isGalleryFavourited: (item: Gallery) => boolean;
    isArtistFavourited: (item: Artist) => boolean;
    isPaintingFavourited: (item: Painting) => boolean;

    clearFavouriteList: (type: Display) => void;
    clearAllFavourites: () => void;

    isFavouritesEmpty: boolean;
    setFavouritesEmpty: () => void;

    getGallery: (galleryId: bigint) => Gallery | undefined;
}

// State management for all global state providers. Set lets you set state, get retrieve
const useAppStore = create<AppState>((set, get) => ({
    currentView: null,
    setCurrentView: (currentView: View) => set({ currentView }),

    currentPopup: null,
    setCurrentPopup: (currentPopup: Popup | null) => set({ currentPopup }),

    showPopup: false,
    toggleShowPopup: () => {
        set((state) => ({ showPopup: !state.showPopup }))
    },

    favouriteGalleries: [],
    setFavouriteGalleries: (favouriteGalleries: Gallery[]) => set({ favouriteGalleries }),

    favouriteArtists: [],
    setFavouriteArtists: (favouriteArtists: Artist[]) => set({ favouriteArtists }),

    favouritePaintings: [],
    setFavouritePaintings: (favouritePaintings: Painting[]) => set({ favouritePaintings }),

    favouriteDisplayed: Display.Gallery,
    setFavouriteDisplayed: (favouriteDisplayed: Display) => set({ favouriteDisplayed }),


    galleries: [],
    setGalleries: (galleries: Gallery[]) => set({ galleries }),

    gallery: null,
    setGallery: (gallery: Gallery) => set({ gallery }),


    artists: [],
    setArtists: (artists: Artist[]) => set({ artists }),

    artist: null,
    setArtist: (artist: Artist) => set({ artist }),

    paintings: [],
    setPaintings: (paintings: Painting[]) => set({ paintings }),


    toggleFavouriteGallery: (item: Gallery) => {
        set((state) => ({ favouriteGalleries: toggle(item, state.favouriteGalleries) }));
        get().setFavouritesEmpty();
    },

    toggleFavouriteArtist: (item: Artist) => {
        set((state) => ({ favouriteArtists: toggle(item, state.favouriteArtists) }));
        get().setFavouritesEmpty();
    },

    toggleFavouritePainting: (item: Painting) => {
        set((state) => ({ favouritePaintings: toggle(item, state.favouritePaintings) }));
        get().setFavouritesEmpty();
    },

    isGalleryFavourited: (item: Gallery) => get().favouriteGalleries.includes(item),
    isArtistFavourited: (item: Artist) => get().favouriteArtists.includes(item),
    isPaintingFavourited: (item: Painting) => get().favouritePaintings.includes(item),

    clearFavouriteList: (type: Display) => {
        if (type === Display.Gallery) {
            get().setFavouriteGalleries([]);
        } else if (type === Display.Artist) {
            get().setFavouriteArtists([]);
        } else {
            get().setFavouritePaintings([]);
        }
        get().setFavouritesEmpty();
    },

    clearAllFavourites: () => {
        get().setFavouriteGalleries([]);
        get().setFavouriteArtists([]);
        get().setFavouritePaintings([]);
        get().setFavouritesEmpty();
    },

    isFavouritesEmpty: true,
    setFavouritesEmpty: () => {
        if (get().favouriteGalleries.length > 0 || get().favouriteArtists.length > 0 || get().favouritePaintings.length > 0) {
            return set((state) => ({ isFavouritesEmpty: state.isFavouritesEmpty = false }));
        }
        set((state) => ({ isFavouritesEmpty: state.isFavouritesEmpty = true }));
    },

    getGallery: (galleryId: bigint) => get().galleries.find((g) => g.galleryId == galleryId),
}));

// Generic function for checking if an item is included in an array, removing if it is, and adding it if not
// Uesd for favourite lists. 
function toggle<T>(item: T, items: T[]) {
    return items.includes(item) ?
        items.filter((i) => i !== item) :
        [...items.map((i) => i), item]
}

export default useAppStore;