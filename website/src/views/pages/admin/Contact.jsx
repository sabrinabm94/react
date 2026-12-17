import React, { Component } from "react";

//components
import Textarea from "../../components/Form/Textarea/Textarea";
import Button from "../../components/Button/Button";
import Form from "../../components/Form/Form/Form";
import Input from "../../components/Form/Input/Input";

//templates
import ShowData from "../../templates/admin/ShowData";

class About extends Component {
    render() {
        return (
            <div
                id="admin-contact"
                className="container-fluid text-center bg-grey"
            >
                <section className="section admin-contact">
                    <h1 className="title">Contact</h1>
                    <ShowData collection="contactElements" registerTitleInList="address" />
                    <h2 className="subtitle">New register</h2>
                    <Form
                        collection="contactElements"
                        className="form"
                        confirmBeforeSubmit
                    >
                        <div className="row">
                            <div className="col-6 col-sm-6">
                                <Textarea
                                    className="input"
                                    name="content"
                                    placeholder="Description"
                                    required={true}
                                    minLength={10}
                                    maxLength={1000}
                                />
                            </div>
                            <div className="col-6 col-sm-6">
                                <Input
                                    type="text"
                                    className="input"
                                    name="address"
                                    placeholder="Address"
                                    required={true}
                                    minLength={2}
                                    maxLength={200}
                                />
                            </div>
                            <div className="col-6 col-sm-6">
                                <Input
                                    type="tel"
                                    className="input"
                                    name="phone"
                                    placeholder="Phone"
                                    required={true}
                                    pattern="(?=.*[0-9])[0-9+(). -]{7,25}"
                                    title="Informe um telefone com pelo menos 7 dígitos."
                                />
                            </div>
                            <div className="col-6 col-sm-6">
                                <Input
                                    type="email"
                                    className="input"
                                    name="email"
                                    placeholder="Email"
                                    required={true}
                                    maxLength={254}
                                />
                            </div>
                            <div className="col-6 col-sm-6">
                                <Input
                                    type="url"
                                    name="imageUrl"
                                    label="Map image URL"
                                    placeholder="https://example.com/map.jpg"
                                    maxLength={2048}
                                    pattern="https://.+"
                                    title="Use a direct HTTPS image URL."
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
}
export default About;
