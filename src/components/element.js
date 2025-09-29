export default function el(tag, attributes = {}, ...nodes) {
    const domelement = document.createElement(tag);
    Object.entries(attributes).forEach(([key, val]) => {
        if (typeof val === "function") {
            domelement.addEventListener(key, val)
        }
        else {
            domelement.setAttribute(key, val)
        }
    });
    domelement.append(...nodes);
    return domelement;
}