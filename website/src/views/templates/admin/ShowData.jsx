import React, { useEffect, useState } from "react";
import Dropdown from "../../components/Dropdown/Dropdown";
import Button from "../../components/Button/Button";
import DeleteData from "../../../services/DeleteData/DeleteData";
import FindAllByCollection from "../../../services/FindAllByCollection/FindAllByCollection";
import Alert from "../../components/Alert/Alert";
import ConfirmationModal from "../../components/ConfirmationModal/ConfirmationModal";

function ShowData({ collection, registerTitleInList }) {
    const [elements, setElements] = useState([]);
    const [pendingDelete, setPendingDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");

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

    useEffect(() => {
        handleGetData().catch(error => console.error("Error in useEffect handleGetData:", error));
    }, [collection]);

    return (
        <div id="admin-show-data" className="container-fluid text-center bg-grey">
            <section className="section show-data">
                <h2 className="subtitle">Delete</h2>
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
                                        className="btn-danger"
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
            </section>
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
