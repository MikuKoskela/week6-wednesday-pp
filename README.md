logIn:

The purpose userSchema.statics.login in userModel.js:
   - Checking that there are no empty strings / data 
   - Handles user authentication, check that email is correct as well as password


 "this" is used when defining statin method in schema. User.findOne() can't be used inside the User schema since it's not defined there yet.

 BCRYPT is part of the logick to classify and the logick part  of user handling is in controller. Model has only the formation or schema and structure.

 In our project we have only the chema and structure in the models




signUp:

The purpose userSchema.statics.lsignup in userModel.js:
   - Checking that there are no empty strings / data 
   - Handles user authentication, check that email is correct as well as password


 "this" is used when defining statin method in schema. User.findOne() can't be used inside the User schema since it's not defined there yet.


Controller-level validation: Good for early input checks and custom error handling.
Model-level validation: Good for enforcing data integrity at the database level.
Validator in both places, depending on your architecture and needs.

Why to use it in in controller: We can validate user input before passing it to the model.


 In our project we have only the chema and structure in the models
