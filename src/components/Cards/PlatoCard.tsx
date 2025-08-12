

export default function PlatoCard({ plato }: { plato: Plato }) {

    return (
        <div 
            style={{
                width: "100%",
                maxWidth: "300px",

                border: "1px solid #ccc",
                borderRadius: "8px",
                
                boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                
                padding: "16px",
                
                cursor: "pointer",
            }}
        >

        <img
            src={plato.urlFoto}
            alt={plato.nombre}
            style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                marginBottom: "8px",
                borderRadius: "8px",
                display: "block"
            }}
        />
        <h2 
            style={{ 
                fontWeight: "600", 
                marginBottom: "8px" 
            }}
        >
            {plato.nombre}
        </h2>
        <p style={{ color: "#777", margin: 0 }}>${plato.precio}</p>
</div>

    )

}