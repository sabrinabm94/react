import React from "react";

const Text = (props) => {
    return (
        <p
            className={props.className}
            data-testid="text-component"
            style={{ whiteSpace: "pre-line" }}
        >
            {props.text}
        </p>
    );
};

export default Text;
