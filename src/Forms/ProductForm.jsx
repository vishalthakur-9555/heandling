import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object({
  productName: yup
    .string()
    .required("Product name is required"),

  category: yup
    .string()
    .required("Category is required"),

  price: yup
    .number()
    .typeError("Price must be a number")
    .positive("Price must be positive")
    .required("Price is required"),

  quantity: yup
    .number()
    .typeError("Quantity must be a number")
    .integer("Quantity must be integer")
    .positive("Quantity must be positive")
    .required("Quantity is required"),

  brand: yup
    .string()
    .required("Brand is required"),

  description: yup
    .string()
    .min(10, "Description minimum 10 characters")
    .required("Description is required"),
});

function ProductForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Product Data:", data);
    alert("Product added successfully!");
    reset();
  };

  return (
    <div className="form-box">
      <h2>Product Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label>Product Name</label>
        <input {...register("productName")} placeholder="Product name" />
        <p>{errors.productName?.message}</p>

        <label>Category</label>
        <select {...register("category")}>
          <option value="">Select Category</option>
          <option value="Mobile">Mobile</option>
          <option value="Laptop">Laptop</option>
          <option value="Clothes">Clothes</option>
          <option value="Shoes">Shoes</option>
        </select>
        <p>{errors.category?.message}</p>

        <label>Price</label>
        <input type="number" {...register("price")} placeholder="Price" />
        <p>{errors.price?.message}</p>

        <label>Quantity</label>
        <input type="number" {...register("quantity")} placeholder="Quantity" />
        <p>{errors.quantity?.message}</p>

        <label>Brand</label>
        <input {...register("brand")} placeholder="Brand" />
        <p>{errors.brand?.message}</p>

        <label>Description</label>
        <textarea {...register("description")} placeholder="Description" />
        <p>{errors.description?.message}</p>

        <button type="submit">Add Product</button>
      </form>
        <hr />
    </div>
  );
}

export default ProductForm;