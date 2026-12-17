import React, { useEffect, useRef } from "react";
import "@/shared/ui/ConfirmationModal/ConfirmationModal.css";
import Alert from "@/shared/ui/Alert/Alert";

function ConfirmationModal({
    title,
    message,
    error,
    confirmLabel = "Confirmar",
    cancelLabel = "Cancelar",
    isBusy = false,
    onConfirm,
    onCancel,
}) {
    const dialogRef = useRef(null);
    const cancelButtonRef = useRef(null);

    useEffect(() => {
        cancelButtonRef.current?.focus();
    }, []);

    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            if (!isBusy) onCancel();
            return;
        }

        if (event.key !== "Tab") return;

        const buttons = dialogRef.current?.querySelectorAll(
            "button:not(:disabled)"
        );
        if (!buttons?.length) return;

        const firstButton = buttons[0];
        const lastButton = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === firstButton) {
            event.preventDefault();
            lastButton.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
            event.preventDefault();
            firstButton.focus();
        }
    };

    return (
        <div
            className="confirmation-modal-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !isBusy) onCancel();
            }}
        >
            <section
                ref={dialogRef}
                className="confirmation-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirmation-modal-title"
                aria-describedby="confirmation-modal-message"
                onKeyDown={handleKeyDown}
            >
                <h2 id="confirmation-modal-title">{title}</h2>
                <p id="confirmation-modal-message">{message}</p>
                {error && <Alert type="danger" message={error} />}
                <div className="confirmation-modal-actions">
                    <button
                        ref={cancelButtonRef}
                        type="button"
                        className="btn btn-default"
                        disabled={isBusy}
                        onClick={onCancel}
                    >
                        {cancelLabel}
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary"
                        disabled={isBusy}
                        onClick={onConfirm}
                    >
                        {isBusy ? "Aguarde..." : confirmLabel}
                    </button>
                </div>
            </section>
        </div>
    );
}

export default ConfirmationModal;
