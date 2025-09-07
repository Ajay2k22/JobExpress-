export default class UserModel {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static register(name, email, password) {
    const id = crypto.randomUUID();
    const newUser = new UserModel(id, name, email, password);
    users.push(newUser);
    return newUser;
  }

  static login(email, password) {
    const userExists = users.find(
      (u) => u.email == email && u.password == password
    );
    return userExists;
  }
}

var users = [
  {
    id: "1",
    name: "admin",
    email: "admin@gmail.com",
    password: "123",
  },
];
