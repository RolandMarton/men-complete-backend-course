import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: [true, 'Name is required'],
			trim: true,
			minLength: 2,
			maxLength: 50,
		},
		email: {
			type: String,
			required: [true, 'Email is required'],
			unique: true,
			lowercase: true,
			trim: true,
			match: [/\S+@\S+\.\S+/, 'Please fill a valid email address'],
		},
		password: {
			type: String,
			required: [true, 'Password is required'],
			minLength: 6,
		},
	},
	{
		timestamps: true,
		// No answer of the API carries the password hash, whichever route sends the user.
		toJSON: {
			transform: (doc, user) => {
				delete user.password;
				return user;
			},
		},
	}
);

const User = mongoose.model('User', userSchema);

export default User;
