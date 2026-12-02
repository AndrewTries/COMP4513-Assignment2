import { useEffect, useState } from "react";
import Painting from "../types/Painting";
import { ViewProps } from "../types/View";

interface PaintingFilterProps extends ViewProps {
}

const PaintingFilter = ({ id = 1, name = 'Painting Filter' }: PaintingFilterProps) => {

    const [paintings, setPaintings] = useState<Painting[]>([]);


    useEffect(() => {
        const url = 'https://comp4513-assignment1-4lpi.onrender.com/api/paintings/single/12';
        if (paintings.length <= 0) {
            fetch(url)
                .then(resp => resp.json())
                .then(data => { console.log(data); setPaintings(data); })
                .catch(err => console.error(err));
        }
    }, []);

    return (
        <div>
            <div>{name}</div>
            {paintings.map((painting) => (
                <div key={painting.paintingID}>
                    <h3>{painting.title}</h3>
                    <p>{painting.description}</p>
                </div>
            ))}
        </div>
    )
}

export default PaintingFilter;