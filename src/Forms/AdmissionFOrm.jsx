import {useForm} from "react-hook-form";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";

const schema =yup.object({
    StudentName:yup
    .string()
    .matches(/^[A-Za-z]+$/,"only letters allowed")
    .required("Student name is required"),


    fatherName:yup
     .string()
     .required("Father  name is required"),

    motherName:yup
    .string()
    .matches(/^[A-Za-z]+$/,"Only letters all allowed")
    .required("Mother name is required"),

    email:yup 
    .string()
    .email("Invalid email")
    .required("Email is required"),

    mobile:yup
    .string()
    .required("Mobile is required")
    .matches("Mother name is required"),

     percentage: yup
    .number()
    .typeError("Percentage must be a number")
    .min(0, "Minimum 0")
    .max(100, "Maximum 100")
    .required("Percentage is required"),

    gender: yup
    .string()
    .required("Gender is required"),

     address: yup
    .string()
    .required("Address is required"),

    city: yup
    .string()
    .required("City is required"),

    pin: yup
    .string()
    .matches(/^\d{6}$/, "PIN must be 6 digits")
    .required("PIN is required"),
});



const AdmissionFOrm = () => {
    const{
        register,
        handleSubmit,
        reset,
        formState:{errors},
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit=(data)=>{
        console.log("Admission Data:",data);
        alert("Admission form submitted!");

        reset();
    }
  return (
    <div>
            <h2>College Admission Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label>Student Name</label>
        <input {...register("studentName")} placeholder="Student Name" />
        <p>{errors.studentName?.message}</p>

        <label>Father Name</label>
        <input {...register("fatherName")} placeholder="Father Name" />
        <p>{errors.fatherName?.message}</p>

        <label>Mother Name</label>
        <input {...register("motherName")} placeholder="Mother Name" />
        <p>{errors.motherName?.message}</p>

        <label>Email</label>
        <input {...register("email")} placeholder="Email" />
        <p>{errors.email?.message}</p>

        <label>Mobile</label>
        <input {...register("mobile")} placeholder="Mobile" />
        <p>{errors.mobile?.message}</p>

        <label>Course</label>
        <select {...register("course")}>
          <option value="">Select Course</option>
          <option value="BCA">BCA</option>
          <option value="B.Tech">B.Tech</option>
          <option value="MCA">MCA</option>
          <option value="Diploma">Diploma</option>
        </select>
        <p>{errors.course?.message}</p>

        <label>Qualification</label>
        <input {...register("qualification")} placeholder="Qualification" />
        <p>{errors.qualification?.message}</p>

        <label>Percentage</label>
        <input
          type="number"
          {...register("percentage")}
          placeholder="Percentage"
        />
        <p>{errors.percentage?.message}</p>

        <label>Gender</label>
        <select {...register("gender")}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <p>{errors.gender?.message}</p>

        <label>Address</label>
        <textarea {...register("address")} placeholder="Address" />
        <p>{errors.address?.message}</p>

        <label>City</label>
        <input {...register("city")} placeholder="City" />
        <p>{errors.city?.message}</p>

        <label>PIN</label>
        <input {...register("pin")} placeholder="PIN" maxLength="6" />
        <p>{errors.pin?.message}</p>

        <button type="submit">Apply for Admission</button>
      </form>

    </div>
  )
}

export default AdmissionFOrm


