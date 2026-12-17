import React from "react";
import Text from "@/shared/ui/Text/Text";
import "@/shared/ui/Panel/Panel.css";

const PainelSecondary = (props) => {
    return (
        <article className="panel panel-default text-center" data-testid="painel-secondary-component">
            <header className="panel-heading">
                <h2 className="title">{props.title}</h2>
            </header>
            <div className="panel-body">
                <Text className="content" text={props.description} />
            </div>
            <footer className="panel-footer">
                <h3 className="subtitle">{props.value}</h3>
                {props.link && (
                    <a className="link btn btn-primary" href={props.link}>
                        See more
                    </a>
                )}
            </footer>
        </article>
    );
};

export default PainelSecondary;
