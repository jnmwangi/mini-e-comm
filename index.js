/** Mini e-commerce
 * Product: name, price, category, image, availabe_qty
 */

// const product = {
//     name: "Omo",
//     price: 10,
//     categery: "Detergents",
//     available_qty: 60,
//     out_of_stock: false
// }

const product_catalogue = [];

// Grab all the ui element
const addProductDialog = document.querySelector("dialog");
const addProductButton = document.querySelector("#addProductBtn");
addProductButton.addEventListener("click", () => {
    addProductDialog.showModal();
});

console.log(addProductDialog.querySelector("button[type=button]"))
addProductDialog.querySelector("button[type=button]").addEventListener("click", () => {
    addProductDialog.close()
});

const form = document.querySelector("dialog form");
form.addEventListener("submit", addProduct);

const productCatalogUI = document.querySelector("#products");

/**
 * Product generation factory(function)
 */

function generate_product(name, price, category, image = "", availabe_qty = 0) {

    const product = {
        name,
        price,
        category,
        out_of_stock: false,
        image,
        availabe_qty
    }

    return product;
}

function addProduct(evt) {
    evt.preventDefault();
    const frm = evt.target;
    const formData = new FormData(frm);
    console.log(formData.entries())

    // Destructure the data from the form
    const {
        name,
        price,
        image,
        category,
        availabe_qty
    } = formData.entries().reduce((a, b) => ({ ...a, [b[0]]: b[1] }), {});

    const product = generate_product(
        name,
        price,
        image,
        category,
        availabe_qty
    );
    product_catalogue.push(product);
    productCatalogUI.innerHTML = "";
    displayProductCatelogue();

    /* const name = prompt("Enter product name: ");
    const price = prompt("Enter product price: ");
    const category = prompt("Enter product category: ");
    const image = prompt("Enter product image url: ");
    const availabe_qty = prompt("Enter product quatinty: ");

    const product = generate_product(name, price, category, image, availabe_qty);

    product_catalogue.push(product);

    productCatalogUI.innerHTML = "";
    displayProductCatelogue(); */
}

function displayProductCatelogue() {
    // For loop: repeat from a cetain point
    for (let i = 0; i < product_catalogue.length; i++) {
        const product_at_i = product_catalogue[i];

        const product_container_div = document.createElement("div");
        const image = document.createElement("img")
        image.src = product_at_i.image

        const productDescription = document.createElement("p");
        productDescription.innerText = `${product_at_i.name} ${product_at_i.price}`

        product_container_div.appendChild(image)
        product_container_div.appendChild(productDescription);


        productCatalogUI.appendChild(product_container_div)

        console.log("Product at i = ", i, product_at_i)
    }
}

