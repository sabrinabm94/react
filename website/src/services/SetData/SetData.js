const SetData = async (collection, form) => {
    if (!collection || !form) {
        throw new Error("Invalid collection or form data");
    }

    const { db, databaseRef, push, set } = await import("../../firebase-database");
    const newRef = push(databaseRef(db, collection));
    await set(newRef, form);
    form.id = newRef.key;
    alert("Sucess!");
    return form;
};

export default SetData;
