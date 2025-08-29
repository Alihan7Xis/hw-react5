import ProductForm from "./ProductForm";
import Button from "../Ui/Button";
import "../App.css";

function AddProduct() {
  const openForm = () => {
    const btn = document.getElementById("add-expense-btn");
    const form = document.getElementById("product-form");

    if (btn && form) {
      btn.style.display = "none";
      form.style.display = "block";
    }
  };

  const closeForm = () => {
    const btn = document.getElementById("add-expense-btn");
    const form = document.getElementById("product-form");

    if (btn && form) {
      btn.style.display = "block";
      form.style.display = "none";
    }
  };

  return (
    <div className="add-product">
      <div id="add-expense-btn">
        <Button onClick={openForm}>Добавить расходы</Button>
      </div>

      <div id="product-form" style={{ display: "none" }}>
        <ProductForm onCancel={closeForm} />
      </div>
    </div>
  );
}

export default AddProduct;
