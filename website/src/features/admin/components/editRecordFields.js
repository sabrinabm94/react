const fieldLimits = {
    name: 80,
    title: 100,
    subtitle: 300,
    content: 2000,
    comment: 1000,
    address: 200,
    phone: 25,
    email: 254,
    imageUrl: 2048,
};

const imageCollections = [
    "companyElements",
    "contactElements",
    "portfolioElements",
];

export function createEditableValues(record, collection) {
    const values = Object.fromEntries(
        Object.entries(record)
            .filter(
                ([name, value]) =>
                    name !== "id" &&
                    name !== "file" &&
                    name !== "fileUrl" &&
                    (typeof value === "string" || typeof value === "number")
            )
            .map(([name, value]) => [name, String(value)])
    );

    if (
        imageCollections.includes(collection) &&
        !Object.prototype.hasOwnProperty.call(values, "imageUrl")
    ) {
        values.imageUrl = "";
    }

    return values;
}

export function getFieldConfig(name) {
    const isImageUrl = name === "imageUrl";
    const isPhone = name === "phone";
    const isEmail = name === "email";
    const isMultiline = name === "content" || name === "comment";

    return {
        id: `edit-record-${name.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
        label: name
            .replace(/([A-Z])/g, " $1")
            .replace(/[_-]/g, " ")
            .replace(/^./, (character) => character.toUpperCase()),
        type: isImageUrl ? "url" : isEmail ? "email" : isPhone ? "tel" : "text",
        isMultiline,
        isRequired: !isImageUrl,
        maxLength: fieldLimits[name] || 2048,
        pattern: isImageUrl
            ? "https://.+"
            : isPhone
              ? "(?=.*[0-9])[0-9+(). -]{7,25}"
              : undefined,
        title: isImageUrl
            ? "Use a direct HTTPS image URL."
            : isPhone
              ? "Informe um telefone com pelo menos 7 dígitos."
              : undefined,
        placeholder: isImageUrl
            ? "https://example.com/image.jpg"
            : undefined,
    };
}
