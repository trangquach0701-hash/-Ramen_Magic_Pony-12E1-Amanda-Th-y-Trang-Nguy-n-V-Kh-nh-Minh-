function updateCart() {
    let rows = document.querySelectorAll(".cart-table tr");
    let grandTotal = 0;

    rows.forEach((row, index) => {
        if (index === 0) return;

        let priceEl = row.querySelector(".price");
        let qtyEl = row.querySelector(".qty");
        let totalEl = row.querySelector(".total");

        if (priceEl && qtyEl && totalEl) {
            let price = parseInt(priceEl.innerText);
            let qty = parseInt(qtyEl.value);

            let rowTotal = price * qty;

            totalEl.innerText = rowTotal.toLocaleString("vi-VN");
            grandTotal += rowTotal;
        }
    });

    document.getElementById("grand-total").innerText =
        "Total: " + grandTotal.toLocaleString("vi-VN") + " VNĐ";
}

document.querySelectorAll(".qty").forEach(input => {
    input.addEventListener("input", updateCart);
});

updateCart();