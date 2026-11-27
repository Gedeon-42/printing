import { useState, useEffect } from "react";

function App() {

    console.log('Electron API:', window.electronAPI);
  // Store receipt information
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState("");

  const [printers, setPrinters] = useState([]);
  const [selectedPrinter, setSelectedPrinter] = useState("");
  const [printing, setPrinting] = useState(false);

  // Calculate total
  const total = Number(quantity) * Number(price);

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-RW").format(amount) + " RWF";
  };

  useEffect(() => {
    const loadPrinters = async () => {
      try {
        const availablePrinters = await window.electronAPI.getPrinters();

        setPrinters(availablePrinters);
      } catch (error) {
        console.error("Failed to load printers:", error);
      }
    };

    loadPrinters();
  }, []);

  // Print receipt using the browser printing function

  const handlePrint = async () => {
    if (!customerName.trim() || !productName.trim()) {
      alert("Please enter customer and product names.");
      return;
    }

    if (
      quantity === "" ||
      price === "" ||
      !Number.isFinite(Number(quantity)) ||
      !Number.isFinite(Number(price)) ||
      Number(quantity) <= 0 ||
      Number(price) < 0
    ) {
      alert("Please enter a valid quantity and price.");
      return;
    }

    try {
      setPrinting(true);

      const result = await window.electronAPI.printReceipt(
        selectedPrinter || null,
      );

      if (result.success) {
        alert("Receipt printed successfully!");
      } else {
        alert("Printing failed: " + result.error);
      }
    } catch (error) {
      console.error("Printing error:", error);
      alert("An error occurred while printing.");
    } finally {
      setPrinting(false);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Printing App</h1>
        <p>Create and print customer receipts</p>
      </header>

      <div className="content">
        {/* Receipt Form */}
        <section className="form-card">
          <h2>Receipt Information</h2>

          <div className="form-group">
            <label>Select Printer</label>

            <select
              value={selectedPrinter}
              onChange={(e) => setSelectedPrinter(e.target.value)}
            >
              <option value="">Choose printer (or use print dialog)</option>

              {printers.map((printer) => (
                <option key={printer.name} value={printer.name}>
                  {printer.displayName || printer.name}
                </option>
              ))}
            </select>
          </div>

          <button onClick={handlePrint} disabled={printing}>
            {printing ? "Printing..." : "Print Receipt"}
          </button>

          <div className="form-group">
            <label>Customer Name</label>

            <input
              type="text"
              placeholder="Enter customer name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Product Name</label>

            <input
              type="text"
              placeholder="Enter product name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Quantity</label>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Unit Price (RWF)</label>

            <input
              type="number"
              min="0"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <button onClick={handlePrint}>Print Receipt</button>
        </section>

        {/* Receipt Preview */}
        <section className="receipt-card">
          <div className="receipt">
            <div className="receipt-header">
              <h2>MY SHOP</h2>
              <p>Customer Receipt</p>
              <small>{new Date().toLocaleDateString()}</small>
            </div>

            <hr />

            <div className="receipt-info">
              <p>
                Customer:
                <strong>{customerName || "Customer name"}</strong>
              </p>

              <p>
                Product:
                <strong>{productName || "Product name"}</strong>
              </p>
            </div>

            <hr />

            <div className="receipt-row">
              <span>Quantity</span>
              <strong>{quantity || 0}</strong>
            </div>

            <div className="receipt-row">
              <span>Unit Price</span>
              <strong>{formatCurrency(Number(price) || 0)}</strong>
            </div>

            <hr />

            <div className="receipt-total">
              <span>Total</span>
              <strong>{formatCurrency(total || 0)}</strong>
            </div>

            <div className="receipt-footer">
              <p>Thank you for shopping with us!</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
