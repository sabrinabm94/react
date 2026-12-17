import React, { useState } from "react";

//components
import Glyphicon from "@/shared/ui/Glyphicon/Glyphicon";
import Text from "@/shared/ui/Text/Text";

const Card = (props) => {
    const [text, setText] = useState("");

    const handleBreaklines = (data) => {
        if (data && data !== null && data !== undefined && data !== "") {
            setText(data);
        }
    };

    return (
        <article className="card" data-testid="card-component">
            <Glyphicon name={props.iconName} />
            <h3 className="title">{props.title}</h3>
            <Text className="subtitle" text={props.subtitle} parentCallback={handleBreaklines} />
        </article>
    );
};

export default Card;
