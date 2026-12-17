async function DeleteData(collection, id) {
    if (!collection || !id) {
        throw new Error("Invalid collection or id");
    }

    const { db, databaseRef, remove } = await import("@/infrastructure/firebase/firebase-database");
    const dataRef = databaseRef(db, `${collection}/${id}`);

    try {
        await remove(dataRef);
    } catch (error) {
        console.error(`Error deleting item with id: ${id}`, error);
        throw error;
    }
}

export default DeleteData;
