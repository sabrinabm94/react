import React, { useEffect, useRef, useState } from "react";
import Alert from "../../components/Alert/Alert";
import ConfirmationModal from "../../components/ConfirmationModal/ConfirmationModal";
import "./EditRecordModal.css";

const fieldLimits = {
    name: 80,
    title: 100,
    subtitle: 300,
    content: 2000,
    comment: 1000,
    address: 200,
    phone: 25,
    email: 254,
    imageUrl: 2048,
};

function createEditableValues(record, collection) {
    const values = Object.fromEntries(
        Object.entries(record)
            .filter(
                ([name, value]) =>
                    name !== "id" &&
                    name !== "file" &&
                    name !== "fileUrl" &&
                    (typeof value === "string" || typeof value === "number")
            )
            .map(([name, value]) => [name, String(value)])
    );

    if (
        ["companyElements", "contactElements", "portfolioElements"].includes(
            collection
        ) &&
        !Object.prototype.hasOwnProperty.call(values, "imageUrl")
    ) {
        values.imageUrl = "";
    }

    return values;
}

function getFieldType(name) {
    if (name === "email") return "email";
    if (name === "phone") return "tel";
    if (name === "imageUrl") return "url";
    return "text";
}

function getFieldLabel(name) {
    return name
        .replace(/([A-Z])/g, " $1")
        .replace(/[_-]/g, " ")
        .replace(/^./, (character) => character.toUpperCase());
}

function EditRecordModal({
    record,
    collection,
    titleField,
    isBusy,
    error,
    onCancel,
    onSave,
}) {
    const formRef = useRef(null);
    const firstFieldRef = useRef(null);
    const [values, setValues] = useState(() =>
        createEditableValues(record, collection)
    );
    const [isFormValid, setIsFormValid] = useState(false);
    const [pendingSave, setPendingSave] = useState(null);
    const fields = Object.keys(values);

    useEffect(() => {
        firstFieldRef.current?.focus();
        setIsFormValid(formRef.current?.checkValidity() ?? false);
    }, []);

    const handleFieldChange = (event) => {
        const { name, value } = event.currentTarget;
        event.currentTarget.dataset.userEdited = "true";
        setValues((currentValues) => ({ ...currentValues, [name]: value }));
        setIsFormValid(event.currentTarget.form.checkValidity());
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (event.currentTarget.reportValidity()) {
            setPendingSave(values);
        }
    };

    const handleDialogKeyDown = (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            if (!isBusy && !pendingSave) onCancel();
            return;
        }

        if (event.key !== "Tab") return;

        const focusableElements = event.currentTarget.querySelectorAll(
            "input:not(:disabled), textarea:not(:disabled), button:not(:disabled)"
        );
        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {
            event.preventDefault();
            firstElement.focus();
        }
    };

    return (
        <>
            <div
                className="confirmation-modal-backdrop"
                onMouseDown={(event) => {
                    if (
                        event.target === event.currentTarget &&
                        !isBusy &&
                        !pendingSave
                    ) {
                        onCancel();
                    }
                }}
            >
                <section
                    className="confirmation-modal edit-record-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="edit-record-title"
                    aria-describedby="edit-record-description"
                    onKeyDown={handleDialogKeyDown}
                >
                    <h2 id="edit-record-title">Editar registro</h2>
                    <p id="edit-record-description">
                        Atualize as informações de{" "}
                        {record[titleField] || "este registro"}.
                    </p>
                    {error && !pendingSave && (
                        <Alert type="danger" message={error} />
                    )}
                    <form
                        ref={formRef}
                        className="edit-record-form"
                        onSubmit={handleSubmit}
                        onInput={(event) =>
                            setIsFormValid(event.currentTarget.checkValidity())
                        }
                    >
                        <div className="edit-record-fields">
                            {fields.map((name, index) => {
                                const isImageUrl = name === "imageUrl";
                                const isRequired = isImageUrl
                                    ? collection === "portfolioElements"
                                    : true;
                                const fieldType = getFieldType(name);
                                const fieldId = `edit-record-${name.replace(
                                    /[^a-zA-Z0-9_-]/g,
                                    "-"
                                )}`;
                                const commonProps = {
                                    id: fieldId,
                                    name,
                                    value: values[name],
                                    required: isRequired,
                                    maxLength: fieldLimits[name] || 2048,
                                    disabled: isBusy,
                                    onChange: handleFieldChange,
                                };
                                const fieldLabel = getFieldLabel(name);

                                return (
                                    <div className="form-group" key={name}>
                                        <label htmlFor={fieldId}>
                                            {fieldLabel}
                                            {isRequired && (
                                                <span
                                                    className="required-symbol"
                                                    aria-hidden="true"
                                                >
                                                    *
                                                </span>
                                            )}
                                        </label>
                                        {name === "content" ||
                                        name === "comment" ? (
                                            <textarea
                                                {...commonProps}
                                                ref={
                                                    index === 0
                                                        ? firstFieldRef
                                                        : undefined
                                                }
                                                rows={4}
                                            />
                                        ) : (
                                            <input
                                                {...commonProps}
                                                ref={
                                                    index === 0
                                                        ? firstFieldRef
                                                        : undefined
                                                }
                                                type={fieldType}
                                                pattern={
                                                    isImageUrl
                                                        ? "https://.+"
                                                        : name === "phone"
                                                          ? "(?=.*[0-9])[0-9+(). -]{7,25}"
                                                          : undefined
                                                }
                                                title={
                                                    isImageUrl
                                                        ? "Use a direct HTTPS image URL."
                                                        : name === "phone"
                                                          ? "Informe um telefone com pelo menos 7 dígitos."
                                                          : undefined
                                                }
                                                placeholder={
                                                    isImageUrl
                                                        ? "https://example.com/image.jpg"
                                                        : undefined
                                                }
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                        <div className="confirmation-modal-actions">
                            <button
                                type="button"
                                className="btn btn-default"
                                disabled={isBusy}
                                onClick={onCancel}
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={!isFormValid || isBusy}
                            >
                                Salvar alterações
                            </button>
                        </div>
                    </form>
                </section>
            </div>
            {pendingSave && (
                <ConfirmationModal
                    title="Confirmar edição"
                    message={`Deseja salvar as alterações de "${record[titleField]}"?`}
                    error={error}
                    confirmLabel="Salvar"
                    isBusy={isBusy}
                    onCancel={() => setPendingSave(null)}
                    onConfirm={() => onSave(pendingSave)}
                />
            )}
        </>
    );
}

export default EditRecordModal;
