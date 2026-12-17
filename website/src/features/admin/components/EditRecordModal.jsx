import React, { useEffect, useRef, useState } from "react";
import Alert from "@/shared/ui/Alert/Alert";
import ConfirmationModal from "@/shared/ui/ConfirmationModal/ConfirmationModal";
import EditRecordField from "./EditRecordField";
import { createEditableValues } from "./editRecordFields";
import "./EditRecordModal.css";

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
                            {fields.map((name, index) => (
                                <EditRecordField
                                    key={name}
                                    name={name}
                                    value={values[name]}
                                    disabled={isBusy}
                                    inputRef={
                                        index === 0 ? firstFieldRef : undefined
                                    }
                                    onChange={handleFieldChange}
                                />
                            ))}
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
