import express from "express";
import cors from "cors" // solve the error CORS => cross origin resources shering
import fs from "node:fs/promises";
import crypto from "node:crypto";  // To take random id

const app = express();
app.use(cors())
const PORT = 5005;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("OK ");
});

async function getTododsFromFile() {
  let data = [];
  try {
    let raw = await fs.readFile("todos.json", "utf-8");
    data = JSON.parse(raw) || [];
  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.writeFile("todos.json", []);
    }
  }
  return data;
}

// create todo api

app.post("/todos", async (req, res) => {
  const { title, description } = req.body || {};
  // validation

  if (!title?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  if (!description?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Description is required ",
    });
  }

  let newTodo = {
    id: crypto.randomUUID(),
    title,
    description,
    isCompleted: false,
    createdAt: Date.now(),
  };

  let data = await getTododsFromFile();
  data.push(newTodo);

  await fs.writeFile("todos.json", JSON.stringify(data, null, 2));

  res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: newTodo,
  });
});

  // get all todos
  app.get("/todos", async (req, res) => {
    let data = await getTododsFromFile();
    //   res.setHeader("Access-Control-Allow-Origin" , "http://127.0.0.1:5501")
    res.status(200).json({
      success: true,
      message: "Todos fetched successfully",
      data,
    });
  });
  // get todos by id /params
app.get("/todos/:id", async (req, res) => {
  const { id } = req.params;

  const todos = await getTododsFromFile();

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    return res.status(404).json({
      success: false,
      message: "Todo not found.",
    });
  }

  res.status(200).json({
    success: true,
    message: "Todo fetched successfully",
    data: todo,
  });
});
  // upadate Todos app
  app.patch("/todos/:id", async (req, res) => {
    const { id } = req.params;
    const { title, description, isCompleted } = req.body || {};
    const todos = await getTododsFromFile();

    const updateTodo = todos.find((todo) => todo.id === id);

    if (!updateTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }
    if (title?.trim()) {
      updateTodo.title = title;
    }

    if (description?.trim()) {
      updateTodo.description = description;
    }

    if (typeof isCompleted === "boolean") {
      updateTodo.isCompleted = isCompleted;
    }

    await fs.writeFile("todos.json", JSON.stringify(todos, null, 2));

    res.status(200).json({
      success: true,
      message: "Todo updated Successfully",
      data: updateTodo,
    });
  });

  // Delete Todo app
  app.delete("/todos/:id", async (req, res) => {
    const { id } = req.params;
    let todos = await getTododsFromFile();
//   [1, 3, 5,6] => filter => 5 => after filter => [1,3,6] => save in file
    const deleteTodo = todos.find((todo) => todo.id === id);

    if (!deleteTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not Found",
      });
    }
    todos = todos.filter((todo)=>{
        if(todo.id !== todo){
            return todo;

        }
    })
    await fs.writeFile("todos.json",JSON.stringify(todos,null,2));
    res.status(200).json({
        success:true,
        message:"Todo Deleted Successfully"
    })
  });

app.listen(PORT, (req, res) => {
  console.log(`https://localhost:${PORT}`);
});
