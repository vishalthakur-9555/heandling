import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object({
  name: yup
    .string()
    .matches(/^[A-Za-z ]+$/, "Only letters allowed")
    .required("Name is required"),

  mobile: yup
    .string()
    .matches(/^[6-9]\d{9}$/, "Invalid mobile number")
    .required("Mobile is required"),

  house: yup
    .string()
    .required("House number is required"),

  area: yup
    .string()
    .required("Area is required"),

  city: yup
    .string()
    .required("City is required"),

  state: yup
    .string()
    .required("State is required"),

  country: yup
    .string()
    .required("Country is required"),

  pin: yup
    .string()
    .matches(/^\d{6}$/, "PIN must be 6 digits")
    .required("PIN is required"),
});

function AddressForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Address Data:", data);
    alert("Address saved successfully!");
    reset();
  };

  return (
    <div className="form-box">
      <h2>Address Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label>Name</label>
        <input {...register("name")} placeholder="Name" />
        <p>{errors.name?.message}</p>

        <label>Mobile</label>
        <input {...register("mobile")} placeholder="Mobile" />
        <p>{errors.mobile?.message}</p>

        <label>House / Flat</label>
        <input {...register("house")} placeholder="House / Flat" />
        <p>{errors.house?.message}</p>

        <label>Area</label>
        <input {...register("area")} placeholder="Area" />
        <p>{errors.area?.message}</p>

        <label>City</label>
        <input {...register("city")} placeholder="City" />
        <p>{errors.city?.message}</p>

        <label>State</label>
        <input {...register("state")} placeholder="State" />
        <p>{errors.state?.message}</p>

        <label>Country</label>
        <input {...register("country")} placeholder="Country" />
        <p>{errors.country?.message}</p>

        <label>PIN</label>
        <input {...register("pin")} placeholder="PIN" maxLength="6" />
        <p>{errors.pin?.message}</p>

        <button type="submit">Save Address</button>
      </form>
      <hr />
    </div>
  );
}

export default AddressForm;