const fs = require("fs");
const path = require("path");

const DB_FILE_PATH = path.join(__dirname, "db.txt");

const readTodosFromFile = () => {
  if (!fs.existsSync(DB_FILE_PATH) || fs.readFileSync(DB_FILE_PATH, "utf-8").trim() === "") {
    return [];
  }
  const text = fs.readFileSync(DB_FILE_PATH, "utf-8").trim();
  const formattedString = `[${text.split("\n").join(",")}]`;
  return JSON.parse(formattedString);
};

const writeTodosToFile = (todos) => {
  const text = todos.map((t) => JSON.stringify(t, null, 2)).join("\n");
  fs.writeFileSync(DB_FILE_PATH, text, "utf-8");
};

function createTodoSync(title) {
  const todos = readTodosFromFile();
  const newTodo = {
    id: Date.now(),
    title: title,
    isCompleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  todos.push(newTodo);
  writeTodosToFile(todos);
  return newTodo;
}

function getTodosSync() {
  if (!fs.existsSync(DB_FILE_PATH)) return "";
  return fs.readFileSync(DB_FILE_PATH, "utf-8"); 
}

function getTodoSync(id) {
  const todos = readTodosFromFile();
  const todo = todos.find((t) => t.id === id);
  return todo ? JSON.stringify(todo, null, 2) : null;
}

function updateTodoSync(id, updates) {
  const todos = readTodosFromFile();
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return null;

  todos[index] = {
    ...todos[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  writeTodosToFile(todos);
  return todos[index];
}

function deleteTodoSync(id) {
  const todos = readTodosFromFile();
  const filtered = todos.filter((t) => t.id !== id);
  writeTodosToFile(filtered);
  return todos.length !== filtered.length;
}

module.exports = {
  createTodoSync,
  getTodosSync,
  getTodoSync,
  updateTodoSync,
  deleteTodoSync,
};
