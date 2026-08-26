import {useForm} from "react-hook-form";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";

import React from 'react'
// validation rules /Schema
const schema =yup.object({
     name:yup
     .string()
     .required("Name is required"),

     email:yup
     .string()
     .required("emailis required"),

     password:yup
     .string()
     .min(8,"password minimum 8 charcters hone chahiye")
     .required("password is required"),


     
     

});
const StudentForm = () => {



    // React Hook Form
     const {
        register,
        handleSubmit,
        reset,
        formState:{errors},

     }=useForm({
        resolver:yupResolver(schema)
     });


     const onSubmit =(data)=>{
        console.log(data);
        reset();
     }
  return (
    <div>
      <h1>Student Form</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
       <label htmlFor="name">Name:-</label>
       <input type="text" name="name" placeholder="Enter your name" {...register("name")} />
       <p>
        {errors.name?.message}
       </p>
       <label htmlFor="email">Email-No:-</label>
       <input type="email" name="email" placeholder="Enter your Email" {...register("email")}/>
       <p>
        {errors.email?.message}
       </p>

       <label htmlFor="password">Password</label>
        <input type="password" name="password" placeholder="Enter your password" {...register("password")} />
        <p>
            {errors.password?.message}
        </p>

        <button type="submit">Submit</button>

      </form>
      <hr />
    </div>
    
  )
}

export default StudentForm
