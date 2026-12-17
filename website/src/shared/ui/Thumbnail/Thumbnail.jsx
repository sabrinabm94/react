import React from "react";
import Text from "@/shared/ui/Text/Text";
import Picture from "@/shared/ui/Picture/Picture";
import "@/shared/ui/Thumbnail/Thumbnail.css";

const Thumbnail = (props) => {
    return (
        <article className="thumbnail" data-testid="thumbnail-component">
            <Picture
                className="picture"
                alt={`Image of ${props.title}`}
                url={props.url}
            />
            <h3 className="title">
                <strong>{props.title}</strong>
            </h3>
            <Text
                className="subtitle"
                text={props.subtitle}
            />
        </article>
    );
};

export default Thumbnail;
