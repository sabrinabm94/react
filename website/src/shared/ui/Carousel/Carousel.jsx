import React from "react";
import "@/shared/ui/Carousel/Carousel.css";

//components
import Glyphicon from "@/shared/ui/Glyphicon/Glyphicon";
import Text from "@/shared/ui/Text/Text";

const Carousel = (props) => {
    return (
        <section
            id="myCarousel"
            className="carousel slide text-center"
            data-ride="carousel"
            data-testid="carousel-component"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
        >
            <ol className="carousel-indicators">
                {props.elements.map((data, key) => (
                    <li
                        className={key === 0 ? "active" : ""}
                        key={data.id || key}
                    >
                        <button
                            type="button"
                            data-target="#myCarousel"
                            data-slide-to={data.number ?? key}
                            aria-label={`Go to slide ${key + 1}`}
                        />
                    </li>
                ))}
            </ol>
            <div className="carousel-inner">
                {props.elements.map((data, key) => (
                    <article
                        className={`item ${key === 0 ? "active" : ""}`}
                        key={data.id || key}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${key + 1} of ${props.elements.length}`}
                    >
                        <h3>{data.title}</h3>
                        <blockquote>
                            <Text className="subtitle" text={data.subtitle} />
                        </blockquote>
                    </article>
                ))}
            </div>
            <button
                type="button"
                className="left carousel-control fake-button"
                aria-label="Previous slide"
                data-target="#myCarousel"
                data-slide="prev"
            >
                <Glyphicon name="chevron-left" />
            </button>
            <button
                type="button"
                className="right carousel-control fake-button"
                aria-label="Next slide"
                data-target="#myCarousel"
                data-slide="next"
            >
                <Glyphicon name="chevron-right" />
            </button>
        </section>
    );
};

export default Carousel;
