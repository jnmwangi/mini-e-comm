import el from "./element.js"

export default ({
    name, price, image, description, category, availabe_qty
}, onCancel = () => { }, afterSubmit = () => { }) => {

    function onSubmit(evt) {
        evt.preventDefault();
        const form = evt.target;
        const formData = new FormData(form);
        const product = formData.entries().reduce((a, [key, val]) => {
            return { ...a, [key]: isNaN(val) ? val : Number(val) }
        }, {})
        form.reset();
        console.log(product)
        afterSubmit(product);
    }

    return el("form", { submit: onSubmit, style:"min-width: 300px" },
        el("h3", {}, "Add Product"),
        el("div", {},
            el("label", {}, "Product name"),
            el("input", { type: "text", name: "name", value: name ?? "" })
        ),
        el("div", {},
            el("label", {}, "Description"),
            el("textarea", { row: 3, name: "description", value: description ?? "" })
        ),
        el("div", {},
            el("label", {}, "Image"),
            el("input", { type: "text", name: "image", value: image ?? "" })
        ),
        el("div", {},
            el("label", {}, "Category"),
            el("select", {}, el("option", { value: "" }, "Select Category"))
        ),
        el("div", {},
            el("label", {}, "Price"),
            el("input", { type: "number", name: "price", value: price ?? "" })
        ),
        el("div", {},
            el("label", {}, "Qantity"),
            el("input", { type: "number", name: "availabe_qty", value: availabe_qty ?? "" })
        ),
        el("div", {},
            el("button", { class: "primary" }, "Submit"),
            el("button", { type: "button", click: onCancel }, "Cancel")
        )
    )
}