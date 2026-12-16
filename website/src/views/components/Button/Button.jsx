import React, { useContext } from "react";
import FormValidityContext from "../../../contexts/FormValidityContext";

const Button = (props) => {
    const formIsValid = useContext(FormValidityContext);
    const isDisabled =
        Boolean(props.disabled) || (props.type === "submit" && formIsValid === false);

    if (!isDisabled) {
        return (
            <button
                className={`button btn ${props.className}`}
                id={props.id}
                type={props.type}
                data-toggle={props.dataToggle}
                data-target={props.dataTarget}
                onClick={props.onClick}
                required={props.required}
                data-testid="button-component"
            >
                {props.text}
                {props.children}
            </button>
        );
    } else {
        return (
            <button
                className={`button btn ${props.className}`}
                id={props.id}
                disabled
                type={props.type}
                data-toggle={props.dataToggle}
                data-target={props.dataTarget}
                onClick={props.onClick}
                data-testid="button-component"
            >
                {props.text}
                {props.children}
            </button>
        );
    }
};
export default Button;
