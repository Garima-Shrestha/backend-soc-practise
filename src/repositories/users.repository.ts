import { User } from "../types/users.types";

let users: User[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export interface IUserRepository {
    getAllUsers(): User[];
    getOneUser(id: string): User | undefined;
    createUser(user: User): User;
    updateUser(id: string, updatedUser: User): User | undefined;
    deleteUser(id: string): User | undefined; 
}

export class UserRepository implements IUserRepository{
    getAllUsers(): User[] {
        return users;
    }
    getOneUser(id: string): User | undefined {
        return users.find(u => u.id === id);
    }
    createUser(user: User): User {
        users.push(user);
        return user;
    }
    updateUser(id: string, updatedUser: User): User | undefined {
        const index = users.findIndex(u => u.id === id);
        if (index === -1) return undefined;

        users[index] = updatedUser;
        return users[index];
    }
    deleteUser(id: string): User | undefined {
        const index = users.findIndex(u => u.id === id);
        if (index === -1) return undefined;

        const deletedUser = users[index];
        users.splice(index, 1);

        return deletedUser;
    }
}