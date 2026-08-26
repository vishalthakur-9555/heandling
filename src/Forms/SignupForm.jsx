
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

const schema =yup.object({
    name:yup
    .string()
    .required("Name is required")
    .matches(/^[A-Za-z]+$/, "only letters allowed"),

    username:yup
    .string()
    .required("Username is required")
    .matches(/^[A-Za-z]+$/,"only letters allowed"),

    email:yup
    .string()
    .min(4,"Username minimum 4 characters")
    .required("Username is required"),

    email:yup
    .string()
    .required("email is required"),

    mobile:yup
    .string()
    .required("Mobile is required")
    .matches(/^[6-9]\d{9}$/,"Invalid mobile required "),

    password:yup
      .string()
       .min(8,"password minimum 8 characters")
       .required("Password is required"),

     confirmPassword:yup
      .string()
       .oneOf([yup.ref("password")], "Passwords do not match")
       .required("Confirm Password is required"),
       

});


const SignupForm = () => {
    const{
    register,
    handleSubmit,
    reset,
    
    formState:{errors},
} = useForm({
    resolver:yupResolver(schema),
});

  const onSubmit =(data)=>{
    console.log("Sinup data:",data)
    alert("Signup successFul!")
    reset();
  }

  return (
    <div>
      <h2>Singnup Form</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name">Name=</label>
        <input type="text" name='name' placeholder='enter your name' {...register("name")} />
       <p>
        {errors.name?.message}
       </p>

        <label htmlFor="username">UserName</label>
        <input type="text" placeholder='Enter your username' {...register("username")}/>
        <p>
        {errors.username?.message}
       </p>
         <label>Email</label>
        <input {...register("email")} placeholder="Email" />
        <p>{errors.email?.message}</p>

        <label>Mobile</label>
        <input {...register("mobile")} placeholder="Mobile" maxLength="10" />
        <p>{errors.mobile?.message}</p>

        <label>Password</label>
        <input
          type="password"
          {...register("password")}
          placeholder="Password"
        />
        <p>{errors.password?.message}</p>

        <label>Confirm Password</label>
        <input
          type="password"
          {...register("confirmPassword")}
          placeholder="Confirm Password"
        />
        <p>{errors.confirmPassword?.message}</p>
         
         <button type='submit'>Signup</button>
      </form>
      <hr />
    </div>
  )
}

export default SignupForm
