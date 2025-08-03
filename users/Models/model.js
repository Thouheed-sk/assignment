import mongoose from "mongoose";

const userDataSchema = new mongoose.Schema({
 username : {type: String, required: true },
 age: { type: Number, required: true },
 email: { type: String, required: true },
});
const userData = mongoose.model('UserData', userDataSchema);
export default userData;
