
// SHOPORA PRODUCTS
const products = [
    {
        id: 1,
        name: "Essential Cotton T-Shirt",
        price: 1500
    },
    {
        id: 2,
        name: "Urban Sport Sneakers",
        price: 4500
    },
    {
        id: 3,
        name: "Classic Minimal Watch",
        price: 3200
    },
    {
        id: 4,
        name: "Everyday Fashion Bag",
        price: 2800
    }
];

// SHOPPING CART
let cart = [];

// ADD TO CART
document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", () => {

        const productId = Number(button.dataset.id);

        const product = products.find(
            item => item.id === productId
        );

        const existingItem = cart.find(
            item => item.id === productId
        );

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        updateCart();

        button.textContent = "ADDED ✓";

        setTimeout(() => {
            button.textContent = "ADD TO BAG +";
        }, 1000);

    });

});

// UPDATE CART
function updateCart() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    document.querySelector(".cart-link").textContent =
        `Bag (${totalItems})`;

    console.log("Cart:", cart);
    console.log("Total Items:", totalItems);
    console.log("Total Price:", totalPrice);
}
