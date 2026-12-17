import React from "react";
import Button from "@/shared/ui/Button/Button";
import Input from "@/shared/ui/forms/Input";
import Form from "@/shared/ui/forms/Form";
import ShowData from "@/features/admin/components/ShowData";

function Customers() {
    return (
        <div id="admin-costumers" className="container-fluid text-center bg-grey">
            <section className="section admin-costumers">
                <h1 className="title">Customers</h1>
                <ShowData collection="costumersElements" registerTitleInList="title" />
                <h2 className="subtitle">New register</h2>
                    <Form
                        collection="costumersElements"
                        className="form"
                        confirmBeforeSubmit
                    >
                        <div className="row">
                            <div className="col-6 col-sm-6 col-md-6 col-lg-6">
                                <Input
                                    type="text"
                                    className="input"
                                    name="title"
                                    placeholder="title"
                                    required={true}
                                    minLength={2}
                                    maxLength={100}
                                />
                            </div>
                            <div className="col-6 col-sm-6 col-md-6 col-lg-6">
                                <Input
                                    type="text"
                                    className="input"
                                    name="subtitle"
                                    placeholder="subtitle"
                                    required={true}
                                    minLength={2}
                                    maxLength={300}
                                />
                            </div>
                            <div className="col-12 col-sm-12 col-md-12 col-lg-12">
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

export default Customers;
