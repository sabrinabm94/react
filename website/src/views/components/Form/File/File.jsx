import React from "react";

const File = (props) => {
    const id = props.id || props.name || props.label || props.placeholder;

    //TODO: converter para pattern de composição
    return (
        <div className="form-group" data-testid="file-component">
            <label htmlFor={id}>
                {props.label || props.placeholder || props.name}
                {props.required && (
                    <span className="required-symbol" aria-hidden="true">
                        *
                    </span>
                )}
            </label>
            <input
                type={props.type}
                name={props.name}
                accept={props.accept}
                id={id}
                placeholder={props.placeholder}
                required={props.required}
            />
        </div>
    );
};

export default File;
