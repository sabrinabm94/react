async function FindAllByCollection(collection) {
    const { db, databaseRef, child, get } = await import("@/infrastructure/firebase/firebase-database");
    const collectionRef = child(databaseRef(db), collection);
    const snapshot = await get(collectionRef);

    if (!snapshot.exists()) return [];

    return Object.entries(snapshot.val()).map(([id, value]) => {
        const record = value?.form && typeof value.form === "object"
            ? value.form
            : value;

        return {
            ...record,
            id,
        };
    });
}

export default FindAllByCollection;
