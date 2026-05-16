const { error } = require("console");
const fs = require("fs");

const userRequestHandler = (req, res) => {
  console.log(req.url, req.method);

  if (req.url === "/") {
    // Home Page with Form
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Complete Backend Journey</title></head>");
    res.write("<body>");
    res.write("<h1>Complete Backend Journey with Abdullah Liaqat</h1>");
    res.write("<h1>Enter Your Details :</h1>");

    res.write('<form action="/submit-details" method="POST">');
    res.write(
      '<input type="text" name="username" placeholder="Enter your name" style="padding:8px; width:300px;"><br><br>',
    );

    res.write("<label>Gender :</label><br><br>");
    res.write('<input type="radio" id="male" name="gender" value="male">');
    res.write('<label for="male"> Male </label><br>');
    res.write('<input type="radio" id="female" name="gender" value="female">');
    res.write('<label for="female"> Female </label><br><br>');

    res.write(
      '<button type="submit" style="padding:10px 20px;">Submit</button>',
    );
    res.write("</form>");

    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (req.method === "POST" && req.url === "/submit-details") {
    const body = [];

    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });
    req.on("end", () => {
      const parseBody = Buffer.concat(body).toString();
      console.log(parseBody);

      const params = new URLSearchParams(parseBody);
      // const jsonObject = {};
      // for (const [key, value] of params.entries()) {
      //     jsonObject[key] = value;
      // }

      // Short method
      const jsonObject = Object.fromEntries(params);
      console.log(jsonObject);

      // Save to file
      fs.writeFile("user.txt", JSON.stringify(jsonObject), (error) => {
        console.log(`Data written Succesfully`);

        // Redirect back to home
        // Jab sab kam ho jyn tab redirect hona isliya isy Async ka bad brackets ka andr rakha
        res.statusCode = 302;
        res.setHeader("Location", "/");
        res.end();
      });
    });
  } else { // Agr oper koi condition  match na ho tab ya chaly ga 
    // 404 - Page Not Found
    res.setHeader("Content-Type", "text/html");
    res.write("<html><head><title>404</title></head><body>");
    res.write("<h1>404 - Page Not Found</h1>");
    res.write("</body></html>");
    res.end();
  }
};

module.exports = userRequestHandler;
