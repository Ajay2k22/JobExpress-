import UserModel from "../models/user.model.js";

export default class AuthController {
  register(req, res) {
    const { name, email, password } = req.body;
    const newUser = UserModel.register(name, email, password);
    return res.render("login", { errorMessage: null });
    // return res.render("login");
  }

  logout(req, res) {
    req.session.destroy((err) => {
      if (err) {
        console.log(err);
      } else {
        return res.redirect("/");
      }
    });
    res.clearCookie("lastVisit");
  }

  renderLogin = (req, res) => {
    return res.render("login", { errorMessage: null });
  };
  renderRegister = (req, res) => {
    return res.render("register");
  };
  login = (req, res) => {
    const { email, password } = req.body;
    const isValidCreds = UserModel.login(email, password);
    if (isValidCreds) {
      req.session.userEmail = email;
      req.session.name = isValidCreds.name;

      return res.redirect("/home");
      //   return res.render("landing");
    } else {
      return res.render("login", { errorMessage: "Inavlid Credentials" });
    }
  };

  landing = (req, res) => {
    res.render("landing", {
      userEmail: req.session.userEmail,
      name: req.session.name,
    });
  };

  applyForJob = (req, res) => {
    res.send("Apply to job with resume upload");
  };

  render404 = (req, res) => {
    res.status(404).send("404 Page Not Found");
  };
}
