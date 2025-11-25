import { Request, Response } from "express";
import { UserService } from "../services/users.services";
import { CreateUserDTO } from "../dtos/users.dto";
import { User } from "../types/users.types";

let userService: UserService = new UserService();

export class UserController {
    getUsers = (req: Request, res: Response) => {
        let response: User[] = userService.getAllUsers();
        res.status(200).json(response);
    }

    getUserById = (req: Request, res: Response) => {
        const id = req.params.id;
        const user = userService.getOneUser(id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        return res.status(200).json(user);
    }

    createUser = (req: Request, res: Response) => {
        try {
            const validation = CreateUserDTO.safeParse(req.body);
            if (!validation.success) {
                return res.status(400).json({ errors: validation.error });
            }

            const { id, username, email, name, age } = validation.data;

            const newUser = userService.createUser({ id, username, email, name, age });
            return res.status(201).json(newUser);

        } catch (err: any) {
            // duplicate or other business logic errors from service
            return res.status(409).json({ error: err.message });
        }
    }

    updateUser = (req: Request, res: Response) => {
    const id = req.params.id;
        try {
            const validation = CreateUserDTO.safeParse(req.body);
            if (!validation.success) {
                return res.status(400).json({ errors: validation.error });
            }

            const { username, email, name, age } = validation.data;

            const updatedUser = userService.updateUser(id, { id, username, email, name, age });

            if (!updatedUser) {
                return res.status(404).json({ error: 'User not found' });
            }

            return res.status(200).json(updatedUser);

        } catch (err: any) {
            return res.status(409).json({ error: err.message });
        }
    }

    deleteUser = (req: Request, res: Response) => {
        const id = req.params.id;

        const deletedUser = userService.deleteUser(id);

        if (!deletedUser) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.status(204).send(); // no content, deletion successful
    }
}