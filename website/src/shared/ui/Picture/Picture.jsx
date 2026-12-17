import "@/shared/ui/Picture/Picture.css";

const Picture = (props) => {
    if (!props.url) return null;

    return (
        <img
            className={props.className}
            src={props.url}
            alt={props.alt || ""}
            style={props.style}
            data-testid="picture-component"
        />
    );
};

export default Picture;
