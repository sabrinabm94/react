import { useState } from "react";

//components
import DeleteData from "@/shared/services/database/DeleteData";
import Alert from "@/shared/ui/Alert/Alert";
import ConfirmationModal from "@/shared/ui/ConfirmationModal/ConfirmationModal";
import "@/shared/ui/Panel/Panel.css";
import "@/features/admin/components/Painel/Painel.css";

function Painel(props) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const [confirmDelete, setConfirmDelete] = useState(false);

    const handleDeleteData = async () => {
        setIsDeleting(true);
        setDeleteError("");

        try {
            await DeleteData(props.collection, props.dataId);
            props.onDelete?.(props.dataId);
            setConfirmDelete(false);
        } catch (error) {
            console.error("Could not delete contact:", error);
            setDeleteError("Não foi possível remover este contato. Tente novamente.");
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <>
            <article
                className="panel panel-default text-center"
                id={props.dataId}
                data-testid="painel-component"
            >
                <div className="row">
                    <div className="col-sm-2">
                        <button
                            className="remove fake-button"
                            type="button"
                            aria-label={`Remover contato ${props.title || ""}`}
                            disabled={isDeleting}
                            onClick={() => {
                                setDeleteError("");
                                setConfirmDelete(true);
                            }}
                        >
                            x
                        </button>
                    </div>
                </div>
                {deleteError && !confirmDelete && (
                    <Alert type="danger" message={deleteError} />
                )}
                <header className="panel-heading">
                    <h2 className="title">{props.title}</h2>
                </header>
                <div className="panel-body">
                    <p
                        className="content"
                        style={{ whiteSpace: "pre-line" }}
                    >
                        {props.content}
                    </p>
                </div>
                <footer className="panel-footer">
                    <h3 className="subtitle">{props.subtitle}</h3>
                </footer>
            </article>
            {confirmDelete && (
                <ConfirmationModal
                    title="Confirmar exclusão"
                    message={`Deseja realmente excluir o contato ${props.title || ""}?`}
                    error={deleteError}
                    confirmLabel="Excluir"
                    isBusy={isDeleting}
                    onCancel={() => {
                        setDeleteError("");
                        setConfirmDelete(false);
                    }}
                    onConfirm={handleDeleteData}
                />
            )}
        </>
    );
}
export default Painel;

