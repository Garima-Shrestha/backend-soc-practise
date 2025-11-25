import { IUserRepository, UserRepository } from "../repositories/users.repository";
import { User } from "../types/users.types";

let userRepository: IUserRepository = new UserRepository;

export class UserService {
    getAllUsers = () => {
        let response = userRepository.getAllUsers().map((user) => {
            return { ...user, username: user.username.toUpperCase(), email: user.email.toUpperCase(), name: user.name.toUpperCase(), age: user.age }
        });
        return response;
    }

    getOneUser = (id: string) => {
        const user = userRepository.getOneUser(id);

        if (!user) return undefined;

            return { ...user, username: user.username.toUpperCase(), email: user.email.toUpperCase(), name: user.name.toUpperCase(), age: user.age }
    }

    createUser = (user: User) => {
        const existingUserById = userRepository.getOneUser(user.id);
        if (existingUserById){
            throw new Error("User ID already exists");
        }

        const existingUserByEmail = userRepository.getAllUsers().find(u => u.email === user.email);
        if (existingUserByEmail) {
            throw new Error("Email already exists");
        }

        const existingUserByUsername = userRepository.getAllUsers().find(u => u.username === user.username);
        if (existingUserByUsername) {
            throw new Error("Username already exists"); 
        }

        return userRepository.createUser(user);
    }

    updateUser = (id: string, updatedUser: User) => {
        const existing = userRepository.getOneUser(id);

        if (!existing) return undefined;

        if (updatedUser.email !== existing.email) {
            const emailTaken = userRepository.getAllUsers().find(u => u.email === updatedUser.email);
            if (emailTaken) {
                throw new Error("Email already exists");
            }
        }

        if (updatedUser.username !== existing.username) {
            const usernameTaken = userRepository.getAllUsers().find(u => u.username === updatedUser.username);
            if (usernameTaken) {
                throw new Error("Username already exists");
            }
        }


        const newUser = userRepository.updateUser(id, updatedUser);
        if (!newUser) return undefined;

        return {
            ...newUser,
            username: newUser.username.toUpperCase(),
            email: newUser.email.toUpperCase(),
            name: newUser.name.toUpperCase(),
            age: newUser.age
        };
    }

    deleteUser = (id: string) => {
        const existing = userRepository.getOneUser(id);
        if (!existing) return undefined; 
        return userRepository.deleteUser(id); 
    };
}