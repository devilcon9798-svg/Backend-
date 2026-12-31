import http from "node:http";

const shoes = [
  { title: "bata", price: 343 },
  { title: "adidas", price: 500 },
  { title: "flite", price: 300 },
  { title: "relaxo", price: 100 },
];
const phone = [
  { title: "Redmagic 10 pro max", price: 300000 },
  { title: "iphone", price: 10089 },
  { title: "Samsung 100 ultra pro max", price: 4000038 },
  { title: "Poco 100x infinity", price: 52532 },
];

// Returns a new instance of server.
const server = http.createServer((request, response) => {
//   console.log("HTTP method", request.method);
//   console.log("url", request.url);
//   console.log("header", request.headers);
//   console.log("hii");

  let {url,method} = request;

  if (url === "/") {
    response.end("<h1>Hey, Welcome to our Web.</h1>");
  } else if (url === "/shoes" && method==="GET") {
    response.setHeader("Content-type", "application/json");
    response.end(JSON.stringify(shoes));
  } else if (url === "/shoes" && method==="POST") {
    request.on("data",(chunks)=>{
      shoes.push(JSON.parse(chunks.toString()))
    })
   
  } else if (url === "/phone") {
    response.setHeader("Content-type", "application/json");
    response.end(JSON.stringify(phone));
  } else {
    response.end("Not Found");
  }
  // console.log(response);
  // response.statusCode("404")
  // response.end("Hey, I am Suraj.")
  // response.end("<h1>Hey, I am Suraj.</h1>  <mark> This is the mark tag</mark>")
  // response.setHeader("Content-type","text/plain")
//   response.setHeader("Content-type", "application/json");
//   response.end(JSON.stringify({ name: "Vandana", age: 17, gender: "female" }));
});

server.listen(3000, () => {
  console.log("Server started on Port", 3000);
});

// console.log("server update");
