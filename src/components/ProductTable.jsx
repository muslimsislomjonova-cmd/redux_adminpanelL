const ProductTable = ({
  products,
  deleteHandler,
  editHandler,
}) => {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Price</th>
          <th>Category</th>
          <th>Actions</th>
        </tr>
      </thead>

    <tbody>
        {products.map((product) => (
            <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>{product.price}</td>
                <td>{product.category}</td>
                <td>
                  <button onClick={() => editHandler(product)}>Edit</button>
                  <button onClick={() => deleteHandler(product.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    };

export default ProductTable;
