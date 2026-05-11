import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";

import {
  addProduct,
  updateProduct,
} from "../store/productSlice";

const ProductForm = ({ editdata, setEditData }) => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (editdata) {
      setTitle(editdata.title);
      setPrice(editdata.price);
      setCategory(editdata.category);
    }
  }, [editdata]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const product = {
      title,
      price,
      category,
    };

    if (editdata) {
      dispatch(
        updateProduct({
          ...product,
          id: editdata.id,
        })
      );

      setEditData(null);
    } else {
      dispatch(addProduct(product));
    }

    setTitle("");
    setPrice("");
    setCategory("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit">
        {editdata ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default ProductForm;