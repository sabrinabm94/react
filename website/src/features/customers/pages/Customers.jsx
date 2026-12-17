import React, { useState, useEffect } from "react";

//components
import Carousel from "@/shared/ui/Carousel/Carousel";

//services
import FindAllByCollection from "@/shared/services/database/FindAllByCollection";

function Customers() {
    const [elements, setElements] = useState([]);

    useEffect(() => {
        FindAllByCollection("costumersElements").then(setElements);
    }, []);

    return (
        <section id="customers" className="customers container-fluid bg-grey">
            <div className="text-center">
                <h1 className="title">CUSTOMERS</h1>
                <h2 className="subtitle">What our customers say</h2>
            </div>
            <div className="row slideanim slide">
                <Carousel elements={elements} />
            </div>
        </section>
    );
}

export default Customers;
