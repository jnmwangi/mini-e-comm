import el from "./element.js";

export default (product) => el("div", { class: "card product", style: "max-width:200px" },
    el("img", {
        src: product.image,
        width: "200px",
        height: "200px",
        style: "object-fit: cover;"
    }),
    el("h3", {}, product.name),
    el("p", { style: "text-wrap:wrap;" }, product.description.substring(0, 160)),
    el("div", {},
        el("span", {}, "Price:"),
        el("strong", {}, `${product.price.toString()}`)
    )
)