import AddProductForm from "./AddProductForm.js";
import el from "./element.js";
import Product from "./Product.js";

export default () => {

    const products = JSON.parse(localStorage.getItem("products") ?? "[]");
    let productsDiv = el("div", { class: "flex", style: "gap:10px;" },
        ...products.map(Product)
    );
    const manageProduct = (product = {}) => AddProductForm(
        product,
        () => addProductDialog.close(),
        (product) => {
            productsDiv.append(Product(product));
            products.push(product);
            addProductDialog.close();
            localStorage.setItem("products", JSON.stringify(products))
        });

    const addProductDialog = el("dialog", {}, manageProduct());

    const catalogueSection = el("section", { style: "display:flex; flex-direction: column; gap:10px" },
        el("div", {},
            addProductDialog,
            el("button", {
                class: "primary",
                click() {
                    addProductDialog.showModal();
                }
            }, "Add Product"),
            el("input", { type: "text", name: "search", placeholder: "Type to search" })
        ),

        productsDiv
    );

    return catalogueSection;
}