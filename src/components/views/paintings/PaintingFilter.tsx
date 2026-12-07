import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldSet, FieldLegend, FieldSeparator, FieldDescription, } from "@/components/ui/field";
import useAppStore from "@/hooks/providers"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectTrigger, SelectValue, SelectGroup, SelectItem } from "@/components/ui/select";

export function PaintingFilter() {
    const galleries = useAppStore((state) => state.galleries);
    const artists = useAppStore((state) => state.artists);
    const paintings = useAppStore((state) => state.paintings);

    const artistNames = artists.map((a) => `${a.firstName} ${a.lastName}`);
    const galleryNames = galleries.map((g) => `${g.galleryName}`);

    return (
        <div className="w-full max-w-md">
            <form>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Painting Filter</FieldLegend>
                        <FieldDescription>
                            Filter for matching paintings
                        </FieldDescription>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                    Title of Art Work
                                </FieldLabel>
                                <Input
                                    id="checkout-7j9-card-name-43j"
                                    placeholder="Starry Night"
                                    required
                                />
                                <FieldDescription>
                                    Match for paintings containing character string
                                </FieldDescription>
                            </Field>
                            <div className="grid grid-cols-3 gap-4">
                                <Field>
                                    <FieldLabel htmlFor="checkout-exp-month-ts6">
                                        Artist
                                    </FieldLabel>
                                    <Select items={artistNames.map((name) => ({ label: name, value: name }))}>
                                        <SelectTrigger id="checkout-exp-month-ts6">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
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
                                    <FieldLabel htmlFor="checkout-7j9-exp-year-f59">
                                        Galleries
                                    </FieldLabel>
                                    <Select items={galleryNames.map((name) => ({ label: name, value: name }))}>
                                        <SelectTrigger id="checkout-7j9-exp-year-f59">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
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
                            <Field>
                                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                    First
                                </FieldLabel>
                                <Input
                                    id="checkout-7j9-card-name-43j"
                                    placeholder="Starry Night"
                                    required
                                />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                    Last
                                </FieldLabel>
                                <Input
                                    id="checkout-7j9-card-name-43j"
                                    placeholder="Starry Night"
                                    required
                                />
                            </Field>
                        </FieldGroup>
                        <FieldDescription>
                            Enter a highest and lowest year
                        </FieldDescription>
                    </FieldSet>
                    <Field orientation="horizontal">
                        <Button type="submit">Submit</Button>
                        <Button variant="outline" type="button">
                            Cancel
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </div>
    )
}

export default PaintingFilter;