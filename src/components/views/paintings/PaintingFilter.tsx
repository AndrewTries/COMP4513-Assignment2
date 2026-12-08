import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldSet, FieldLegend, FieldSeparator, FieldDescription, } from "@/components/ui/field";
import useAppStore from "@/hooks/providers"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectTrigger, SelectValue, SelectGroup, SelectItem } from "@/components/ui/select";
import { useState } from "react";
import { Painting } from "@/components/types/Painting";

type FilterResult = {
    title?: string;
    artist?: string;
    gallery?: string;
    minYear?: string;
    maxYear?: string;
}

export function usePaintingFilter() {
    const paintings = useAppStore((state) => state.paintings);
    const [gallery, setGallery] = useState<string | null>(null);
    const [artist, setArtist] = useState<string | null>(null);

    const artistNames = Array.from(new Set(paintings.map((p) => p.artists.fullName)));
    const galleryNames = Array.from(new Set(paintings.map((p) => p.galleries.galleryName)));

    const handleClear = () => {
        setArtist(null);
        setGallery(null);
        setFilteredPaintings(paintings);
    }

    const [filteredPaintings, setFilteredPaintings] = useState<Painting[]>();

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        for (const [key, value] of Array.from(formData.entries())) {
            if (typeof value === 'string' && value.trim() === "") formData.delete(key);
        }

        const data = Object.fromEntries(formData.entries()) as FilterResult;

        setFilteredPaintings(paintings.filter((painting) => {
            if (data.title && !painting.title.toLowerCase().includes(data.title?.toLowerCase())) return false;
            if (data.artist && painting.artists.fullName?.toString() !== data.artist) return false;
            if (data.gallery && painting.galleries.galleryName?.toString() !== data.gallery) return false;
            if (data.minYear && !(Number(painting.yearOfWork) >= Number(data.minYear))) return false;
            if (data.maxYear && !(Number(painting.yearOfWork) <= Number(data.maxYear))) return false;
            return true;
        }));
    }

    const PaintingFilter = (
        <div className="w-full max-w-md">
            <form onSubmit={handleSubmit}>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Painting Filter</FieldLegend>
                        <FieldDescription>
                            Filter for matching paintings
                        </FieldDescription>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="title" >
                                    Title of Art Work
                                </FieldLabel>
                                <Input
                                    name="title"
                                    id="title"
                                    placeholder="Starry Night"
                                />
                                <FieldDescription>
                                    Match for paintings containing character string
                                </FieldDescription>
                            </Field>
                            <div className="grid grid-cols-2 gap-4">
                                <Field>
                                    <FieldLabel htmlFor="artist">
                                        Artist
                                    </FieldLabel>
                                    <Select name="artist" value={artist} onValueChange={setArtist} items={artistNames.map((name) => ({ label: name, value: name }))}>
                                        <SelectTrigger
                                            id="artist"
                                            name="artist"
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="flex w-full">
                                            <SelectGroup className="grow flex-col">
                                                {artistNames.map((item) => (
                                                    <SelectItem key={item} value={item}>
                                                        {item}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="gallery">
                                        Gallery
                                    </FieldLabel>
                                    <Select name="gallery" value={gallery} onValueChange={setGallery} items={galleryNames.map((name) => ({ label: name, value: name }))}>
                                        <SelectTrigger
                                            id="gallery"
                                            name="gallery"
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="flex w-full">
                                            <SelectGroup className="grow flex-col">
                                                {galleryNames.map((item) => (
                                                    <SelectItem key={item} value={item}>
                                                        {item}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </Field>
                            </div>
                        </FieldGroup>
                    </FieldSet>
                    <FieldSeparator />
                    <FieldSet>
                        <FieldLegend>Year</FieldLegend>
                        <FieldGroup>
                            <div className="grid grid-cols-2 gap-4">
                                <Field>
                                    <FieldLabel htmlFor="minYear">
                                        Min
                                    </FieldLabel>
                                    <Input
                                        id="minYear"
                                        name="minYear"
                                        type="number"
                                        placeholder="1245"
                                    />
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="maxYear">
                                        Max
                                    </FieldLabel>
                                    <Input
                                        id="maxYear"
                                        name="maxYear"
                                        type="number"
                                        placeholder="1831"
                                    />
                                </Field>
                            </div>
                        </FieldGroup>
                        <FieldDescription>
                            Enter a highest and lowest year
                        </FieldDescription>
                    </FieldSet>
                    <Field orientation="horizontal">
                        <Button type="submit">Submit</Button>
                        <Button variant="outline" type="reset" onClick={handleClear}>
                            Clear
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    )
    return { PaintingFilter, filteredPaintings };
}

