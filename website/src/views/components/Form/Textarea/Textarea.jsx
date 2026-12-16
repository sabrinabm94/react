import React from "react";

const Textarea = (props) => {
    const label = props.label || props.placeholder || props.name;
    const id = props.id || props.name || label;

    return (
        <div className="form-group">
            {label && (
                <label htmlFor={id}>
                    {label}
                    {props.required && (
                        <span className="required-symbol" aria-hidden="true">
                            *
                        </span>
                    )}
                </label>
            )}
            <textarea
                className={props.className}
                name={props.name}
                id={id}
                placeholder={props.placeholder}
                required={props.required}
                minLength={props.minLength}
                maxLength={props.maxLength}
                data-testid="textarea-component"
            />
        </div>
    );
};

export default Textarea;
