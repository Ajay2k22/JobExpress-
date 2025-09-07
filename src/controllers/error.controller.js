export default class ErrorController {
  render404 = (req, res) => {
    return res.render("404");
    res.status(404).send("404 Page Not Found");
  };
}
