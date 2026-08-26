import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object({
  employeeName: yup
    .string()
    .matches(/^[A-Za-z ]+$/, "Only letters allowed")
    .required("Employee name is required"),

  employeeId: yup
    .string()
    .required("Employee ID is required"),

  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),

  mobile: yup
    .string()
    .matches(/^[6-9]\d{9}$/, "Invalid mobile number")
    .required("Mobile is required"),

  department: yup
    .string()
    .required("Department is required"),

  designation: yup
    .string()
    .required("Designation is required"),

  salary: yup
    .number()
    .typeError("Salary must be a number")
    .positive("Salary must be positive")
    .required("Salary is required"),

  joiningDate: yup
    .string()
    .required("Joining date is required"),

  address: yup
    .string()
    .required("Address is required"),
});

function EmployeeForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Employee Data:", data);
    alert("Employee registered successfully!");
    reset();
  };

  return (
    <div className="form-box">
      <h2>Employee Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label>Employee Name</label>
        <input {...register("employeeName")} placeholder="Employee Name" />
        <p>{errors.employeeName?.message}</p>

        <label>Employee ID</label>
        <input {...register("employeeId")} placeholder="Employee ID" />
        <p>{errors.employeeId?.message}</p>

        <label>Email</label>
        <input {...register("email")} placeholder="Email" />
        <p>{errors.email?.message}</p>

        <label>Mobile</label>
        <input {...register("mobile")} placeholder="Mobile" />
        <p>{errors.mobile?.message}</p>

        <label>Department</label>
        <select {...register("department")}>
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Sales">Sales</option>
          <option value="Marketing">Marketing</option>
        </select>
        <p>{errors.department?.message}</p>

        <label>Designation</label>
        <input {...register("designation")} placeholder="Designation" />
        <p>{errors.designation?.message}</p>

        <label>Salary</label>
        <input type="number" {...register("salary")} placeholder="Salary" />
        <p>{errors.salary?.message}</p>

        <label>Joining Date</label>
        <input type="date" {...register("joiningDate")} />
        <p>{errors.joiningDate?.message}</p>

        <label>Address</label>
        <textarea {...register("address")} placeholder="Address" />
        <p>{errors.address?.message}</p>

        <button type="submit">Register Employee</button>
      </form>
      <hr />
    </div>
  );
}

export default EmployeeForm;