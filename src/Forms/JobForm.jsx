import { useForm } from "react-hook-form";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup"

const schema =yup.object({
    name:yup
    .string()
    .required("name is required")
    .matches(/^[A-Za-z]+$/,"only letters allowed"),

    email:yup
    .string()
    .email("Invalid email")
    .required("Name is required"),

     mobile:yup
     .string()
     .required("Mobile is required")
     .matches(/^[6-9]\d{9}$/,"Invalid mobile number"),

     qualification:yup
     .string()
     .required("Qualification is required"),

     experience:yup
     .number()
     .typeError("Experience must be a number")
     .min(0,"Experience cannot be negative")
     .required("Experience is required"),

     skills:yup
     .string()
     .required("Skills are required"),

     salary:yup
     .number()
     .typeError("salary must be a number")
     .positive("salary must be positive")
     .required("Salary is required"),

     address: yup
    .string()
    .required("Address is required"),
})



const JobForm = () => {
     const {
        register,
        handleSubmit,
        reset,
        formState:{errors},

     }= useForm({
        resolver:yupResolver(schema),
     });

     const onSubmit =(data) =>{
        console.log("Job data:", data)
        alert("Job application submitted!");
        reset();
     }

  return (
    <div>
      <h2>Job Application Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name">Name:-</label>
        <input type="text" {...register("name")} placeholder="Enter the name"/>
        <p>
            {errors.name?.message}
        </p>
        
         <label>Email</label>
        <input {...register("email")} placeholder="Email" />
        <p>{errors.email?.message}</p>

        <label>Mobile</label>
        <input {...register("mobile")} placeholder="Mobile" />
        <p>{errors.mobile?.message}</p>

        <label>Qualification</label>
        <input
          {...register("qualification")}
          placeholder="Qualification"
        />
        <p>{errors.qualification?.message}</p>

        <label>Experience</label>
        <input
          type="number"
          {...register("experience")}
          placeholder="Experience in years"
        />
        <p>{errors.experience?.message}</p>

        <label>Skills</label>
        <textarea {...register("skills")} placeholder="React, JavaScript..." />
        <p>{errors.skills?.message}</p>

        <label>Expected Salary</label>
        <input
          type="number"
          {...register("salary")}
          placeholder="Expected salary"
        />
        <p>{errors.salary?.message}</p>

        <label>Address</label>
        <textarea {...register("address")} placeholder="Address" />
        <p>{errors.address?.message}</p>

        <button type="submit">Apply</button>
      </form>
      <hr />
    </div>
  )
}

export default JobForm
