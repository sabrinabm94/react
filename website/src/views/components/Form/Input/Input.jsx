import React from "react";

const Input = (props) => {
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
            <input
                type={props.type}
                className={props.className}
                name={props.name}
                id={id}
                placeholder={props.placeholder}
                required={props.required}
                minLength={props.minLength}
                maxLength={props.maxLength}
                min={props.min}
                max={props.max}
                pattern={props.pattern}
                title={props.title}
                autoComplete={props.autoComplete}
                data-testid="input-component"
            />
        </div>
    );
};

export default Input;
