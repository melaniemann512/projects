const menuItems = [
    { name: "Surfer’s Turkey Club", image: "images/surfers_turkey.jpg", price: 8.99 },
    { name: "Coastal Veggie Wrap", image: "images/veggie_wrap.jpg", price: 7.49 },
    { name: "Shrimp Po’ Boy", image: "images/shrimp_poboy.jpg", price: 10.99 },
    { name: "Beach BBQ Pulled Pork", image: "images/pulled_pork.jpg", price: 9.49 },
    { name: "Tuna Melt", image: "images/tuna_melt.jpg", price: 8.49 }
];

const prices = [8.99, 7.49, 10.99, 9.49, 8.49];
const images = ["images/surfers_turkey.jpg", "images/veggie_wrap.jpg", "images/shrimp_poboy.jpg", "images/pulled_pork.jpg", "images/tuna_melt.jpg"];

window.onload = function() {
    const tbody = document.querySelector("#menuTable tbody");
    menuItems.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><img src="${item.image}" alt="${item.name}" width="100"></td>
            <td>${item.name}</td>
            <td>$${item.price.toFixed(2)}</td>
        `;
        tbody.appendChild(row);
    });
};