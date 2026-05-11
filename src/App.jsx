import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  addProduct,
  updateProduct,
} from "./store/productSlice";

import ProductTable from "./components/ProductTable";
import ProductForm from "./components/ProductForm";
import Loader from "./components/Loader";
import Dashboard from "./pages/Dashboard";

function App() {
  const dispatch = useDispatch();

  const { items, isLoading, error } = useSelector(
    (state) => state.products
  );

  const [editData, setEditData] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAdd = (product) => {
    dispatch(addProduct(product));
  };

  const handleEdit = (item) => {
    setEditData(item);
  };

  const handleUpdate = (product) => {
    dispatch(updateProduct(product));
    setEditData(null);
  };

  return (
    <div className="container">
      <h1>Admin Panel</h1>

      <Dashboard total={items.length} />

      <ProductForm
        addHandler={handleAdd}
        editData={editData}
        updateHandler={handleUpdate}
      />

      {isLoading && <Loader />}

      {error && <h2>{error}</h2>}

      <ProductTable
        products={items}
        editHandler={handleEdit}
      />
    </div>
  );
}

export default App;