import React from "react";
import { getFieldConfig } from "./editRecordFields";

function EditRecordField({
    name,
    value,
    disabled,
    inputRef,
    onChange,
}) {
    const field = getFieldConfig(name);
    const commonProps = {
        id: field.id,
        name,
        value,
        required: field.isRequired,
        maxLength: field.maxLength,
        disabled,
        onChange,
    };

    return (
        <div className="form-group">
            <label htmlFor={field.id}>
                {field.label}
                {field.isRequired && (
                    <span className="required-symbol" aria-hidden="true">
                        *
                    </span>
                )}
            </label>
            {field.isMultiline ? (
                <textarea {...commonProps} ref={inputRef} rows={4} />
            ) : (
                <input
                    {...commonProps}
                    ref={inputRef}
                    type={field.type}
                    pattern={field.pattern}
                    title={field.title}
                    placeholder={field.placeholder}
                />
            )}
        </div>
    );
}

export default EditRecordField;
