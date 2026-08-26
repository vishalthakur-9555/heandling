import {useForm} from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema =yup.object({
    email:yup
    .string()
    .email("Enter valid email")
    .required("enter your required"),

    password:yup
    .string()
    .required("enter your required")


})


const LoginForm = () => {
     const{
        register,
        handleSubmit,
        reset,
        formState:{errors},
     }=useForm({
        resolver:yupResolver(schema),
     })

     const onSubmit=(data)=>{
        console.log("login Data:",data)
        alert("login successfull")
        reset();
     }


  return (
    <div className="Form-box">
        <h1>Login Form</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
            <label htmlFor="email">Email:-</label>
            <input type="email" placeholder="Enter your email" {...register("email")} />
            <p>
                {errors.email?.message}
            </p>

            <label htmlFor="password">Password</label>
            <input type="password" placeholder="Enter your Password" {...register("password")} />
            <p>
                {errors.password?.message}
            </p>

            <button type="submit">Submit</button>
        </form>
        <hr />
      
    </div>
  )
}

export default LoginForm;
