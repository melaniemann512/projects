function calculate() {
    const quantities = document.querySelectorAll(".quantity");
    let subtotal = 0;
    quantities.forEach(input => {
        const quantity = parseInt(input.value) || 0;
        const price = parseFloat(input.getAttribute("data-price"));
        subtotal += quantity * price;
    });
    const tax = subtotal * 0.0825; // 8.25% sales tax
    const total = subtotal + tax;
    alert(`Total: $${total.toFixed(2)}`);
}