import * as registerSchema from "yup"

export const  registervalid = registerSchema.object({
   FullName:registerSchema.string().required().min(3,"Your name must be at least 3 chreacter."),
   Email:registerSchema.string().required("Email is requird.").email("please enter a valid email."),
   password:registerSchema.string().required("password is requird").min(8,"password must be at least 8 chreacter.").matches(/\d/,"password must contain a number"),
   confirmPassword:registerSchema.string().required("confirm password is required").oneOf([registerSchema.ref("password")],"Password must match"),
   terms:registerSchema.boolean().oneOf([true],"You must accept terms and conditions").required(),
})