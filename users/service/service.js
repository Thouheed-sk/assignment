import userValidationSchema from "../../Validators/validators.js";
import userData from "../../Models/model.js";



  /**
 * Fetch all users from DB
 */
  export const getAllUsers = async () => {
  const users = await userData.find();
  return users;
};


/**
 * Create a new user with Joi validation
 * @param {Object} usersData
 */
export const createUser = async (usersData) => {
  // Validate user data using Joi
  const { error } = userValidationSchema.validate(usersData);
  if (error) {
    return {
      success: false,
      statusCode: 400,
      message: `Validation error: ${error.details[0].message}`
    };
  }


  // Insert into DB
  const newUser = await userData.create(usersData);
  return {
    success: true,
    statusCode: 201,
    message: 'User created successfully',
    data: newUser
  };
};

/**
 * Update user by ID with validation
 */
export const updateUser = async (id, userData) => {
  const { error } = userValidationSchema.validate(userData);
  if (error) {
    return {
      success: false,
      statusCode: 400,
      message: `Validation error: ${error.details[0].message}`
    };
  }

  const updatedUser = await User.findByIdAndUpdate(id, userData, { new: true });
  if (!updatedUser) {
    return { success: false, statusCode: 404, message: 'User not found' };
  }

  return {
    success: true,
    statusCode: 200,
    message: 'User updated successfully',
    data: updatedUser
  };
};

/**
 * Delete user by ID
 */
export const deleteUser = async (id) => {
  const user = await userData.findByIdAndDelete(id);
  if (!user) {
    return { success: false, statusCode: 404, message: 'User not found' };
  }

  return {
    success: true,
    statusCode: 200,
    message: 'User deleted successfully'
  };
};
