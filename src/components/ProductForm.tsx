import React from "react";
import Button from "../Ui/Button";
import "../App.css";

interface ProductFormProps {
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ onCancel }) => {
  const submitHandler = () => {
    onCancel();
  };

  return (
    <form className="product-form" onSubmit={submitHandler}>
      <div className="form-control">
        <label>Заголовок</label>
        <input type="text" placeholder="Напишите название расхода" />
      </div>

      <div className="form-control">
        <label>Цена</label>
        <input type="number" placeholder="Введите сколько вы потратили" />
      </div>

      <div className="form-control">
        <label>Дата</label>
        <input type="date" />
      </div>

      <div className="form-actions">
        <Button type="button" onClick={onCancel}>
          Отмена
        </Button>
        <Button type="submit">Добавить</Button>
      </div>
    </form>
  );
};

export default ProductForm;
