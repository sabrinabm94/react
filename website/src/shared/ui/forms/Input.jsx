import React, { useId, useState } from "react";
import "@/shared/ui/forms/FormControls.css";

const Input = (props) => {
    const label = props.label || props.placeholder || props.name;
    const generatedId = useId();
    const id = props.id || props.name || generatedId;
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const isPassword = props.type === "password";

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
            <div className={isPassword ? "password-input-wrapper" : undefined}>
                <input
                    type={
                        isPassword && isPasswordVisible ? "text" : props.type
                    }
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
                {isPassword && (
                    <button
                        type="button"
                        className="password-toggle"
                        aria-label={
                            isPasswordVisible ? "Ocultar senha" : "Mostrar senha"
                        }
                        aria-controls={id}
                        onClick={() =>
                            setIsPasswordVisible((visible) => !visible)
                        }
                    >
                        <span
                            className={`glyphicon glyphicon-eye-${isPasswordVisible ? "close" : "open"}`}
                            aria-hidden="true"
                        />
                    </button>
                )}
            </div>
        </div>
    );
};

export default Input;
