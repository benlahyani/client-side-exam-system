// AuthService manages user registration, login, logout,
// and the currently logged-in user using localStorage.

import { User } from "../models/User.js";

export class AuthService {
  constructor() {
    this.usersStorageKey = "users";
    this.currentUserStorageKey = "currentUser";
  }

  // Returns all users from localStorage
  getAllUsers() {
    const data = localStorage.getItem(this.usersStorageKey);

    if (!data) {
      return [];
    }

    const plainUsers = JSON.parse(data);

    return plainUsers.map(userData => {
      const user = new User(
        userData.fullName,
        userData.userId,
        userData.password,
        userData.role
      );

      user.id = userData.id;
      user.createdAt = userData.createdAt;

      return user;
    });
  }

  // Saves all users to localStorage
  saveUsers(users) {
    localStorage.setItem(this.usersStorageKey, JSON.stringify(users));
  }

  // Registers a new user if the user ID does not already exist
  register(fullName, userId, password, role) {
    const users = this.getAllUsers();

    const userExists = users.some(user => user.userId === userId);

    if (userExists) {
      throw new Error("User ID already exists.");
    }

    const newUser = new User(fullName, userId, password, role);

    users.push(newUser);

    this.saveUsers(users);

    return newUser;
  }

  // Logs in a user by user ID and password
  login(userId, password) {
    const users = this.getAllUsers();

    const user = users.find(existingUser =>
      existingUser.userId === userId &&
      existingUser.password === password
    );

    if (!user) {
      throw new Error("Invalid user ID or password.");
    }

    localStorage.setItem(this.currentUserStorageKey, JSON.stringify(user));

    return user;
  }

  // Returns the currently logged-in user
  getCurrentUser() {
    const data = localStorage.getItem(this.currentUserStorageKey);

    if (!data) {
      return null;
    }

    const userData = JSON.parse(data);

    const user = new User(
      userData.fullName,
      userData.userId,
      userData.password,
      userData.role
    );

    user.id = userData.id;
    user.createdAt = userData.createdAt;

    return user;
  }

  // Logs out the current user
  logout() {
    localStorage.removeItem(this.currentUserStorageKey);
  }

  // Checks if there is a logged-in user
  isLoggedIn() {
    return this.getCurrentUser() !== null;
  }
}