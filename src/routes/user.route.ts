import express from 'express'
import { addUserController, deleteUserController, getAllUsersController, getAllUsersWithAddressesController, getUserByIDController, updateUserController } from '../controllers/user.controller';

const routes = express.Router();
routes.post('/', addUserController)
routes.get('/addresses', getAllUsersWithAddressesController)
routes.get('/',getAllUsersController);
routes.get('/:id', getUserByIDController);
routes.put('/:id', updateUserController);
routes.delete('/:id', deleteUserController);

export default routes;