
// Get elements from the HTML page
const customerName = document.getElementById('customerName');
const productName = document.getElementById('productName');
const quantity = document.getElementById('quantity');
const price = document.getElementById('price');

const calculateButton = document.getElementById('calculateButton');
const totalAmount = document.getElementById('totalAmount');

// Listen for button clicks
calculateButton.addEventListener('click', function () {

    // Get values entered by the user
    const customer = customerName.value.trim();
    const product = productName.value.trim();

    const productQuantity = Number(quantity.value);
    const productPrice = Number(price.value);

    // Validate inputs
    if (customer === '' || product === '') {
        alert('Please enter customer name and product name');
        return;
    }

    if (
        quantity.value === '' ||
        price.value === '' ||
        !Number.isFinite(productQuantity) ||
        !Number.isFinite(productPrice) ||
        productQuantity <= 0 ||
        productPrice < 0
    ) {
        alert('Please enter a valid quantity and price');
        return;
    }

    // Calculate total
    const total = productQuantity * productPrice;

    // Display total
    totalAmount.textContent =
        total.toLocaleString('en-US') + ' RWF';

});
