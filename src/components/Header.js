import el from "./element.js";

export default function Header(){
    return el("header", {}, 
        el("h1", {}, "Mini e-commerce"),
        el("div", {}, el("button", {}, "Cart"))
    )
}