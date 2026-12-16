import React from "react";

//components
import Input from "../../components/Form/Input/Input";
import File from "../../components/Form/File/File";
import Textarea from "../../components/Form/Textarea/Textarea";
import Button from "../../components/Button/Button";
import Form from "../../components/Form/Form/Form";

//services
import ShowData from "../../templates/admin/ShowData";

function Company() {
    return (
        <div id="admin-company" className="container-fluid text-center bg-grey">
            <section className="section admin-company">
                <h1 className="title">Company</h1>
                <ShowData collection="companyElements" registerTitleInList="name" />
                <h2 className="subtitle">New register</h2>
                <Form
                    collection="companyElements"
                    className="form"
                    confirmBeforeSubmit
                >
                    <div className="row">
                        <div className="col-6 col-sm-6">
                            <Input
                                type="text"
                                className="input"
                                name="name"
                                placeholder="name"
                                required={true}
                                minLength={2}
                                maxLength={80}
                            />
                        </div>
                        <div className="col-6 col-sm-6">
                            <Textarea
                                className="input"
                                name="content"
                                placeholder="Content"
                                required={true}
                                minLength={10}
                                maxLength={2000}
                            />
                        </div>
                        <div className="col-6 col-sm-6">
                            <File
                                type="file"
                                className="file"
                                name="file"
                                placeholder="Logo"
                                accept="image/*"
                            />
                        </div>
                        <div className="col-12 col-sm-12">
                            <Button
                                type="submit"
                                className="btn-primary"
                                text="Submit"
                            />
                        </div>
                    </div>
                </Form>
            </section>
        </div>
    );
}

export default Company;
