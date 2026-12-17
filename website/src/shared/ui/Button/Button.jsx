import React, { useContext } from "react";
import FormValidityContext from "@/shared/contexts/FormValidityContext";
import "@/shared/ui/Button/Button.css";

const Button = (props) => {
    const formIsValid = useContext(FormValidityContext);
    const type = props.type || "button";
    const isDisabled =
        Boolean(props.disabled) || (type === "submit" && formIsValid === false);

    return (
        <button
            className={`button btn ${props.className || ""}`}
            id={props.id}
            type={type}
            data-toggle={props.dataToggle}
            data-target={props.dataTarget}
            onClick={props.onClick}
            aria-label={props["aria-label"]}
            disabled={isDisabled}
            data-testid="button-component"
        >
            {props.text}
            {props.children}
        </button>
    );
};
export default Button;
