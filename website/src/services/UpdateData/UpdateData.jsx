import React, { Component } from "react";

class UpdateData extends Component {
    async updateData(collection, form) {
        if ((collection !== null && collection !== undefined && collection !== "") 
        && (form !== null && form !== undefined && form !== "") 
        && (form.id !== null && form.id !== undefined)) {
            const { db, databaseRef, set } = await import("../../firebase-database");
            set(databaseRef(db, collection + "/" + form.id), {
                form
            })
                .then((response) => {
                    if(window !== undefined) {
                        return window.location.reload(false);
                    }
                })
                .catch((error) => {
                    return error;
                });
        }
    }

    render() {
        return (<div />);
    }
}

export default UpdateData;
