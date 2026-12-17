import React, { useEffect, useRef, useState } from "react";
import SetData from "@/shared/services/database/SetData";
import Alert from "@/shared/ui/Alert/Alert";
import ConfirmationModal from "@/shared/ui/ConfirmationModal/ConfirmationModal";
import FormValidityContext from "@/shared/contexts/FormValidityContext";

function Form({
    collection,
    className,
    children,
    confirmBeforeSubmit = false,
}) {
    const formRef = useRef(null);
    const [isFormValid, setIsFormValid] = useState(false);
    const [pendingForm, setPendingForm] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        setIsFormValid(formRef.current?.checkValidity() ?? false);
    }, []);

    const updateFormValidity = (event) => {
        const target = event.target;
        if (
            target instanceof HTMLElement &&
            target.matches("input, textarea, select")
        ) {
            target.dataset.userEdited = "true";
        }

        setIsFormValid(event.currentTarget.checkValidity());
    };

    const sendData = (event) => {
        event.preventDefault();

        if (!collection || !event.currentTarget.reportValidity()) return;

        const form = {};
        const formElements = event.currentTarget.elements;

        for (let element of formElements) {
            if (element?.name && !element.disabled) {
                form[element.name] = element.value;
            }
        }

        formRef.current = event.currentTarget;
        setError("");
        setSuccess("");
        if (confirmBeforeSubmit) {
            setPendingForm(form);
        } else {
            saveForm(form);
        }
    };

    const saveForm = async (form) => {
        setIsSubmitting(true);
        setError("");

        try {
            await SetData(collection, form);
            formRef.current?.reset();
            formRef.current
                ?.querySelectorAll("[data-user-edited]")
                .forEach((field) => delete field.dataset.userEdited);
            setIsFormValid(formRef.current?.checkValidity() ?? false);
            setPendingForm(null);
            setSuccess("Informações cadastradas com sucesso.");
        } catch (submitError) {
            console.error("Error saving form data:", submitError);
            setError("Não foi possível salvar as informações. Tente novamente.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleConfirmSubmission = async () => {
        if (!pendingForm) return;
        await saveForm(pendingForm);
    };

    return (
        <FormValidityContext.Provider value={isFormValid && !isSubmitting}>
            <>
                <form
                    ref={formRef}
                    onSubmit={sendData}
                    onInput={updateFormValidity}
                    onChange={updateFormValidity}
                    className={className}
                    id={className}
                    data-testid="form-component"
                >
                    {children}
                </form>
                {error && !pendingForm && (
                    <Alert type="danger" message={error} />
                )}
                {success && <Alert type="success" message={success} />}
                {pendingForm && (
                    <ConfirmationModal
                        title="Confirmar cadastro"
                        message="Deseja salvar estas informações?"
                        error={error}
                        confirmLabel="Sim"
                        isBusy={isSubmitting}
                        onCancel={() => {
                            if (!isSubmitting) {
                                setError("");
                                setPendingForm(null);
                            }
                        }}
                        onConfirm={handleConfirmSubmission}
                    />
                )}
            </>
        </FormValidityContext.Provider>
    );
}

export default Form;
