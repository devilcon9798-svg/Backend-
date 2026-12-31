import http from "node:http";

const cloths = [
  { title: "T-shirt", price: 200 },
  { title: "Shirt", price: 500 },
  { title: "Pant", price: 300 },
  { title: "fullPant", price: 600 },
];
const shoes = [
  { title: "bata", price: 343 },
  { title: "adidas", price: 500 },
  { title: "flite", price: 300 },
  { title: "relaxo", price: 100 },
];
const server = http.createServer((req, res) => {
  //   console.log("Http Method", req.method);
  //   console.log("url", req.url);
  //   console.log("header", req.headers);
  //   console.log("hello");

  let url = req.url;

  if (url === "/") {
    res.end("<h1>Hey, Welcome to our E-commerce websites</h1>");
  } else if (url === "/cloths") {
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify(cloths));
  } else if (url === "/shoes") {
    res.setHeader("Content-type", "application/json");
    res.end(JSON.stringify(shoes));
  } else {
    console.log("Page Not Found");
  }
});

server.listen(3001, () => {
  console.log("Server is running on port", 3001);
});
