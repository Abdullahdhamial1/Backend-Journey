const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
        <html>
        <head>
            <title>Sigma Calculator</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    height: 100vh;
                    margin: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                }
                .container {
                    text-align: center;
                }
                h1 {
                    font-size: 3.5rem;
                    margin-bottom: 30px;
                    text-shadow: 0 4px 10px rgba(0,0,0,0.3);
                }
                .btn {
                    padding: 15px 40px;
                    font-size: 1.3rem;
                    background: #fff;
                    color: #667eea;
                    border: none;
                    border-radius: 50px;
                    cursor: pointer;
                    text-decoration: none;
                    display: inline-block;
                    font-weight: bold;
                    box-shadow: 0 8px 15px rgba(0,0,0,0.2);
                    transition: 0.3s;
                }
                .btn:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 12px 20px rgba(0,0,0,0.3);
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Welcome to Sigma Calculator</h1>
                <a href="/calculator" class="btn">Open Calculator</a>
            </div>
        </body>
        </html>
    `);
    return res.end();
  } else if (req.url === "/calculator") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
        <html>
        <head>
            <title>Sigma Calculator</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: linear-gradient(135deg, #667eea, #764ba2);
                    height: 100vh;
                    margin: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                }
                .container {
                    text-align: center;
                    background: rgba(255,255,255,0.1);
                    padding: 40px;
                    border-radius: 20px;
                    backdrop-filter: blur(10px);
                }
                h1 {
                    margin-bottom: 30px;
                }
                input {
                    padding: 12px;
                    font-size: 1.2rem;
                    width: 250px;
                    margin: 10px;
                    border: none;
                    border-radius: 8px;
                }
                button {
                    padding: 12px 40px;
                    font-size: 1.3rem;
                    background: #fff;
                    color: #667eea;
                    border: none;
                    border-radius: 50px;
                    cursor: pointer;
                    margin-top: 20px;
                    font-weight: bold;
                }
                button:hover {
                    background: #f0f0f0;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Sigma Calculator</h1>
                <form action="/calculate-result" method="POST">
                <input type="number" name="num1" placeholder="Enter first number" required><br>
                <input type="number" name="num2" placeholder="Enter second number" required><br>
                <button type="submit">Calculate Sum</button>
                </form>
                
                
            </div>
        </body>
        </html>
    `);
    return res.end();
  } else if (req.method === "POST" && req.url === "/calculate-result") {
    const body = [];
    let sum;

    req.on("data", (chunk) => {
      body.push(chunk);
    });

    req.on("end", () => {
      const parseBody = Buffer.concat(body).toString();

      const params = new URLSearchParams(parseBody);

      const num1 = parseFloat(params.get("num1")) || 0;
      const num2 = parseFloat(params.get("num2")) || 0;
      sum = num1 + num2;

      console.log("Number 1:", num1);
      console.log("Number 2:", num2);
      console.log("Sum:", sum);
      res.setHeader("Content-Type", "text/html");
      res.write(`
        <html>
        <head>
            <title>Sigma Calculator</title>
            <style>
                        body {
                            font-family: Arial, sans-serif;
                            background: linear-gradient(135deg, #667eea, #764ba2);
                            height: 100vh;
                            margin: 0;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            color: white;
                            text-align: center;
                        }
                        h1 { font-size: 3rem; }
                        h2 { font-size: 2.5rem; margin: 20px 0; }
                        .btn {
                            padding: 12px 30px;
                            font-size: 1.2rem;
                            background: #fff;
                            color: #667eea;
                            border: none;
                            border-radius: 50px;
                            text-decoration: none;
                            display: inline-block;
                            margin-top: 20px;
                        }
                    </style>
        </head>
        <body>
            <div class="container">
                <h1>Result Page</h1>
                <h2>Your sum is ${sum}</b></h2>
                <a href="/calculator" class="btn">Calculate Again</a>
            </div>
        </body>
        </html>
    `);
      return res.end();
    });

    // Jab bi hum req.on("end") ka bahir output show karyn ga to ya bahir wala sum calculate hony sa pehly run ho jy ga aur output undefined ay ga
    // res.setHeader("Content-Type", "text/html");
    //   res.write(`
    //     <html>
    //     <head>
    //         <title>Sigma Calculator</title>
    //         <style>
    //                     body {
    //                         font-family: Arial, sans-serif;
    //                         background: linear-gradient(135deg, #667eea, #764ba2);
    //                         height: 100vh;
    //                         margin: 0;
    //                         display: flex;
    //                         align-items: center;
    //                         justify-content: center;
    //                         color: white;
    //                         text-align: center;
    //                     }
    //                     h1 { font-size: 3rem; }
    //                     h2 { font-size: 2.5rem; margin: 20px 0; }
    //                     .btn {
    //                         padding: 12px 30px;
    //                         font-size: 1.2rem;
    //                         background: #fff;
    //                         color: #667eea;
    //                         border: none;
    //                         border-radius: 50px;
    //                         text-decoration: none;
    //                         display: inline-block;
    //                         margin-top: 20px;
    //                     }
    //                 </style>
    //     </head>
    //     <body>
    //         <div class="container">
    //             <h1>Result Page</h1>
    //             <h2>Your sum is ${sum}</b></h2>
    //             <a href="/calculator" class="btn">Calculate Again</a>
    //         </div>
    //     </body>
    //     </html>
    // `);
    //   return res.end();

    return; // Important
  }

  // 404 Page
  res.setHeader("Content-Type", "text/html");
  res.end("<h1>404 - Page Not Found</h1>");
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
