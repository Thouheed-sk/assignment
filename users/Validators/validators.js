import Joi from "joi";
const userValidationSchema = Joi.object({
    username: Joi.string()
        .alphanum()
        .min(3)
        .max(30)
        .required(),
    age: joi.number().min(1).max(120).required(),
    email: joi.string().email().required(),
    })
export default userValidationSchema;