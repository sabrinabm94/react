import React, { Component } from "react";

//components
import Input from "../../components/Form/Input/Input";
import Button from "../../components/Button/Button";
import Form from "../../components/Form/Form/Form";

//templates
import ShowData from "../../templates/admin/ShowData";

class Portfolio extends Component {
    render() {
        return (
            <div
            id="admin-portfolio"
            className="container-fluid text-center bg-grey"
        >
            <section className="section admin-portfolio">
                <h1 className="title">Portfolio</h1>
                <ShowData collection="portfolioElements" registerTitleInList="title" />
                <h2 className="subtitle">New register</h2>
                    <Form
                        collection="portfolioElements"
                        className="form"
                        confirmBeforeSubmit
                    >
                        <div className="row">
                            <div className="col-4 col-sm-4 col-md-4 col-lg-4">
                                <Input
                                    type="text"
                                    className="input"
                                    name="title"
                                    placeholder="Title"
                                    required={true}
                                    minLength={2}
                                    maxLength={100}
                                />
                            </div>
                            <div className="col-4 col-sm-4 col-md-4 col-lg-4">
                                <Input
                                    type="text"
                                    className="input"
                                    name="subtitle"
                                    placeholder="Subtitle"
                                    required={true}
                                    minLength={2}
                                    maxLength={300}
                                />
                            </div>
                            <div className="col-4 col-sm-4 col-md-4 col-lg-4">
                                <Input
                                    type="url"
                                    name="imageUrl"
                                    label="Image URL"
                                    placeholder="https://example.com/project.jpg"
                                    maxLength={2048}
                                    pattern="https://.+"
                                    title="Use a direct HTTPS image URL."
                                    required={true}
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
}
export default Portfolio;
