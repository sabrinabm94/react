async function UpdateData(collection, id, form) {
    if (
        !collection ||
        !id ||
        !form ||
        typeof form !== "object" ||
        Array.isArray(form)
    ) {
        throw new Error("Invalid collection, id, or form data");
    }

    const { db, databaseRef, set } = await import("@/infrastructure/firebase/firebase-database");
    await set(databaseRef(db, `${collection}/${id}`), form);
}

export default UpdateData;
