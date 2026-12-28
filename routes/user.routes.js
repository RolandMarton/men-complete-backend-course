import { Router } from 'express';

import authorize from '../middlewares/auth.middleware.js';
import { getUser, getUsers } from '../controllers/user.controller.js';

const userRouter = Router();

userRouter.get('/', authorize, getUsers);
userRouter.get('/:id', authorize, getUser);

userRouter.post('/', (req, res) => {
	res.send({ message: 'CREATE new user' });
});

userRouter.put('/:id', (req, res) => {
	res.send({ message: 'UPDATE user' });
});

userRouter.delete('/:id', (req, res) => {
	res.send({ message: 'DELETE user' });
});

export default userRouter;
