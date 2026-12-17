import React, { useState, useEffect } from "react";
import "./PageHeader.css";

//components
import Text from "../components/Text/Text";

//services
import FindOneByCollection from "../../services/FindOneByCollection/FindOneByCollection";

function PageHeader() {
    const [elements, setElements] = useState(null);
    const [loadStatus, setLoadStatus] = useState("loading");

    useEffect(() => {
        let isMounted = true;

        FindOneByCollection("companyElements")
            .then((data) => {
                if (!isMounted) return;
                setElements(data);
                setLoadStatus(data ? "ready" : "empty");
            })
            .catch((error) => {
                console.error("Could not load company page header:", error);
                if (isMounted) setLoadStatus("error");
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section className="page-header jumbotron text-center">
            <h1 className="title">{elements?.name || "Company"}</h1>
            {elements?.content ? (
                <Text className="subtitle" text={elements.content} />
            ) : (
                <p className="subtitle">
                    {loadStatus === "loading"
                        ? "Loading company information..."
                        : loadStatus === "error"
                          ? "Company information could not be loaded."
                          : "Company information has not been configured."}
                </p>
            )}
        </section>
    );
}

export default PageHeader;
