import React, { useState, useEffect } from "react";

//components
import Painel from "@/features/admin/components/Painel/Painel";

//services
import FindAllByCollection from "@/shared/services/database/FindAllByCollection";

function ClientsContact(props) {
    const [elements, setElements] = useState([]);
    useEffect(() => {
        FindAllByCollection("clientsContactElements").then((elementArray) => {
            setElements(elementArray);
        });
    }, []);

    return (
        <section
            id="clients-contact"
            className="clients-contact container-fluid bg-grey"
        >
            <h1 className="title">Contact submissions</h1>
            <div className="row">
                <>
                    {elements.map((data, key) => {
                        return (
                            <div className="col-sm-4" key={key}>
                                <Painel
                                    collection="clientsContactElements"
                                    dataId={data.id}
                                    title={data.name}
                                    subtitle={data.email}
                                    content={data.comment}
                                    onDelete={(id) => {
                                        setElements((currentElements) =>
                                            currentElements.filter((element) => element.id !== id)
                                        );
                                    }}
                                />
                            </div>
                        );
                    })}
                </>
            </div>
        </section>
    );
}

export default ClientsContact;
