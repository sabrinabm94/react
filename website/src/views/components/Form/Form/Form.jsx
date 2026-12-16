import React, { useEffect, useRef, useState } from "react";
import { ref, storage, uploadBytes, getDownloadURL } from "../../../../firebase-storage";
import SetData from "../../../../services/SetData/SetData";
import Alert from "../../Alert/Alert";
import ConfirmationModal from "../../ConfirmationModal/ConfirmationModal";
import FormValidityContext from "../../../../contexts/FormValidityContext";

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

    const sendData = (event) => {
        event.preventDefault();

        if (!collection || !event.currentTarget.reportValidity()) return;

        const form = {};
        const formElements = event.currentTarget.elements;

        for (let element of formElements) {
            if (element?.name && !element.disabled) {
                if (element.type === "file" && element.files?.length > 0) {
                    form[element.name] = element.files[0];
                } else {
                    form[element.name] = element.value;
                }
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
            if (form.file) {
                const file = form.file;
                const fileRef = ref(storage, `${collection}/${file.name}`);
                await uploadBytes(fileRef, file);
                form.fileUrl = await getDownloadURL(fileRef);
                delete form.file;
            }

            await SetData(collection, form);
            formRef.current?.reset();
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
                    onInput={(event) => setIsFormValid(event.currentTarget.checkValidity())}
                    onChange={(event) => setIsFormValid(event.currentTarget.checkValidity())}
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
                        confirmLabel="Salvar"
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
