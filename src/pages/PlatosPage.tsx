import { useEffect, useState } from "react";
import PlatoCard from "../components/Cards/PlatoCard";



export default function PlatosPage(){
    const [platos, setPlatos] = useState<Plato[]>([]);

    useEffect(() => {
        fetch("http://localhost:8080/platos")
        .then(res => res.json())
        .then(data => {setPlatos(data); console.log("platos: ", platos)})
        .catch(err => console.error("Error fetching products:", err));
    }, []);

    return (
        <div 
            style={{
                display: "grid",
                gap: "40px",          
                gridTemplateColumns: "repeat(3, 1fr)",

                padding: "16px",
                
                justifyItems: "center",  // horizontal alignment
                alignItems: "center",
            }}
            
        >
            {platos.map(plato => (
                <PlatoCard key={plato.id} plato={plato} />
            ))}
        </div>
    );
}