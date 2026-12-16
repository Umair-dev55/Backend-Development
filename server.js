const app = require("./src/app");

//Home
// app.get("/", (req, res) => {
//   res.send("Home Page");
// });

//About
// app.get("/about", (req, res) => {
//   res.send("About page");
// });

//contact
// app.get("/contact", (req, res) => {
//   res.send("contact page");
// });

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
