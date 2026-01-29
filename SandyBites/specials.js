const specialItems = [
    { name: "Crab Cake Slider", image: "images/crab_cake.jpg", price: 11.99 },
    { name: "Lobster Roll", image: "images/lobster_roll.jpg", price: 14.99 },
    { name: "Spicy Fish Tacos", image: "images/fish_tacos.jpg", price: 9.99 },
    { name: "Mango Chicken Salad Sandwich", image: "images/chicken_salad.jpg", price: 8.99 },
    { name: "Clam Chowder Bread Bowl", image: "images/clam_chowder.jpg", price: 10.49 }
];

const prices = [11.99, 14.99, 9.99, 8.99, 10.49];
const images = ["images/crab_cake.jpg", "images/lobster_roll.jpg", "images/fish_tacos.jpg", "images/chicken_salad.jpg", "images/clam_chowder.jpg"];

window.onload = function() {
    const tbody = document.querySelector("#specialsTable tbody");
    specialItems.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><img src="${item.image}" alt="${item.name}" width="100"></td>
            <td>${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
        `;
        tbody.appendChild(row);
    });
};