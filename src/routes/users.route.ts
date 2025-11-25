import { Router } from "express";
import { UserController } from "../contollers/users.controller";

const router: Router = Router();
const userController = new UserController();

router.get('/', userController.getUsers);


router.get('/:id', userController.getUserById);


router.post('/', userController.createUser);

router.put('/:id', userController.updateUser);

router.delete('/:id', userController.deleteUser);

export default router