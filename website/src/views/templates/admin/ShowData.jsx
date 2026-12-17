import React, { useEffect, useState } from "react";
import Dropdown from "../../components/Dropdown/Dropdown";
import Button from "../../components/Button/Button";
import DeleteData from "../../../services/DeleteData/DeleteData";
import UpdateData from "../../../services/UpdateData/UpdateData";
import FindAllByCollection from "../../../services/FindAllByCollection/FindAllByCollection";
import Alert from "../../components/Alert/Alert";
import ConfirmationModal from "../../components/ConfirmationModal/ConfirmationModal";
import EditRecordModal from "./EditRecordModal";

function ShowData({ collection, registerTitleInList }) {
    const [elements, setElements] = useState([]);
    const [pendingDelete, setPendingDelete] = useState(null);
    const [editingRecord, setEditingRecord] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const [updateError, setUpdateError] = useState("");

    // Função para buscar dados
    const handleGetData = () => {
        return new Promise((resolve, reject) => {
            FindAllByCollection(collection)
                .then(data => {
                    setElements(data);
                    resolve();
                })
                .catch(error => {
                    console.error("Error fetching data:", error);
                    reject(error);
                });
        });
    };

    // Função para deletar dados
    const handleDeleteData = async () => {
        if (!pendingDelete) return;

        setIsDeleting(true);
        setDeleteError("");
        try {
            await DeleteData(collection, pendingDelete.id);
            setElements((currentElements) =>
                currentElements.filter((element) => element.id !== pendingDelete.id)
            );
            setPendingDelete(null);
        } catch (error) {
            console.error("Could not delete admin record:", error);
            setDeleteError("Não foi possível excluir o registro. Tente novamente.");
        } finally {
            setIsDeleting(false);
        }
    };

    const handleUpdateData = async (form) => {
        if (!editingRecord) return;

        setIsUpdating(true);
        setUpdateError("");
        const updatedRecord = { ...form, id: editingRecord.id };

        try {
            await UpdateData(collection, editingRecord.id, updatedRecord);
            setElements((currentElements) =>
                currentElements.map((element) =>
                    element.id === editingRecord.id ? updatedRecord : element
                )
            );
            setEditingRecord(null);
        } catch (error) {
            console.error("Could not update admin record:", error);
            setUpdateError("Não foi possível atualizar o registro. Tente novamente.");
        } finally {
            setIsUpdating(false);
        }
    };

    useEffect(() => {
        handleGetData().catch(error => console.error("Error in useEffect handleGetData:", error));
    }, [collection]);

    return (
        <div id="admin-show-data" className="container-fluid text-center bg-grey">
            <section className="section show-data">
                <h2 className="subtitle">Manage records</h2>
                <Dropdown
                    className="show-data-dropdown"
                    id="show-data-dropdown"
                    buttonText="Register list"
                    onOpen={handleGetData} // Atualiza os valores quando é aberto
                >
                    <>
                        {elements && elements.length > 0 ? (
                            elements.map((element) => (
                                <li className="show-data-dropdown-item" key={element.id} id={element.id}>
                                    <p>{element[registerTitleInList]}</p>
                                    <Button
                                        className="btn-secondary"
                                        aria-label={`Editar ${element[registerTitleInList] || "registro"}`}
                                        disabled={isDeleting || isUpdating}
                                        onClick={() => {
                                            setUpdateError("");
                                            setEditingRecord(element);
                                        }}
                                    >
                                        edit
                                    </Button>
                                    <Button
                                        className="btn-danger"
                                        aria-label={`Excluir ${element[registerTitleInList] || "registro"}`}
                                        disabled={isDeleting || isUpdating}
                                        onClick={() => {
                                            setDeleteError("");
                                            setPendingDelete(element);
                                        }}
                                    >
                                        x
                                    </Button>
                                </li>
                            ))
                        ) : (
                            <li className="dropdown-item">No data available</li>
                        )}
                    </>
                </Dropdown>
                {deleteError && <Alert type="danger" message={deleteError} />}
                {updateError && !editingRecord && (
                    <Alert type="danger" message={updateError} />
                )}
            </section>
            {editingRecord && (
                <EditRecordModal
                    record={editingRecord}
                    collection={collection}
                    titleField={registerTitleInList}
                    isBusy={isUpdating}
                    error={updateError}
                    onCancel={() => {
                        setUpdateError("");
                        setEditingRecord(null);
                    }}
                    onSave={handleUpdateData}
                />
            )}
            {pendingDelete && (
                <ConfirmationModal
                    title="Confirmar exclusão"
                    message={`Deseja realmente excluir "${pendingDelete[registerTitleInList]}"?`}
                    error={deleteError}
                    confirmLabel="Excluir"
                    isBusy={isDeleting}
                    onCancel={() => {
                        setDeleteError("");
                        setPendingDelete(null);
                    }}
                    onConfirm={handleDeleteData}
                />
            )}
        </div>
    );
}

export default ShowData;
