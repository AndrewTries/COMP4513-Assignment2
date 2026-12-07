import { useEffect, useState } from "react";
import { Painting } from "../../types/Painting";
import { PaintingGrid } from "../shared/PaintingGrid";

export const PaintingList = () => {

    const [paintings, setPaintings] = useState<Painting[]>([]);

    useEffect(() => {
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/paintings';
        if (paintings.length <= 0) {
            fetch(url)
                .then(resp => resp.json())
                .then(data => { console.log(data); setPaintings(data); })
                .catch(err => console.error(err));
        }
    }, []);

    return (<PaintingGrid name="Paintings" paintings={paintings} artistSort={false} columns="3" />)
}