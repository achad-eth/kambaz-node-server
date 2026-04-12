let todos = [
  {
    id: 1,
    title: "Learn Node",
    completed: false,
    description: "Practice Express routes",
  },
  {
    id: 2,
    title: "Build API",
    completed: true,
    description: "Finish lab endpoints",
  },
  {
    id: 3,
    title: "Test UI",
    completed: false,
    description: "Connect frontend to backend",
  },
];

export default function WorkingWithArrays(app) {
  const getTodos = (req, res) => {
    const { completed } = req.query;

    if (completed !== undefined) {
      const completedBool = completed === "true";
      return res.json(todos.filter((t) => t.completed === completedBool));
    }

    res.json(todos);
  };

  const createNewTodo = (req, res) => {
    const newTodo = {
      id: new Date().getTime(),
      title: "New Task",
      completed: false,
      description: "New Description",
    };
    todos.push(newTodo);
    res.json(todos);
  };

  const getTodoById = (req, res) => {
    const todo = todos.find((t) => t.id === parseInt(req.params.id, 10));

    if (!todo) {
      return res
        .status(404)
        .json({ message: `Todo with ID ${req.params.id} not found` });
    }

    res.json(todo);
  };

  const removeTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id, 10));

    if (todoIndex === -1) {
      return res
        .status(404)
        .json({ message: `Unable to delete Todo with ID: ${id}` });
    }

    todos.splice(todoIndex, 1);
    res.json(todos);
  };

  const updateTodoTitle = (req, res) => {
    const { id, title } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id, 10));

    if (!todo) {
      return res
        .status(404)
        .json({ message: `Unable to update Todo with ID: ${id}` });
    }

    todo.title = title;
    res.json(todos);
  };

  const updateTodoDescription = (req, res) => {
    const { id, description } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id, 10));

    if (!todo) {
      return res
        .status(404)
        .json({ message: `Unable to update Todo with ID: ${id}` });
    }

    todo.description = description;
    res.json(todos);
  };

  const updateTodoCompleted = (req, res) => {
    const { id, completed } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id, 10));

    if (!todo) {
      return res
        .status(404)
        .json({ message: `Unable to update Todo with ID: ${id}` });
    }

    todo.completed = completed === "true";
    res.json(todos);
  };

  const postNewTodo = (req, res) => {
    const newTodo = {
      id: new Date().getTime(),
      title: req.body.title || "New Task",
      description: req.body.description || "New Description",
      completed: req.body.completed || false,
    };

    todos.push(newTodo);
    res.json(newTodo);
  };

  const deleteTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id, 10));

    if (todoIndex === -1) {
      return res
        .status(404)
        .json({ message: `Unable to delete Todo with ID: ${id}` });
    }

    todos.splice(todoIndex, 1);
    res.sendStatus(200);
  };

  const updateTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id, 10));

    if (todoIndex === -1) {
      return res
        .status(404)
        .json({ message: `Unable to update Todo with ID: ${id}` });
    }

    todos[todoIndex] = {
      ...todos[todoIndex],
      ...req.body,
      id: parseInt(id, 10),
    };

    res.json(todos[todoIndex]);
  };

  app.get("/lab5/todos", getTodos);
  app.get("/lab5/todos/create", createNewTodo);
  app.get("/lab5/todos/:id/delete", removeTodo);
  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  app.get("/lab5/todos/:id/description/:description", updateTodoDescription);
  app.get("/lab5/todos/:id/completed/:completed", updateTodoCompleted);
  app.get("/lab5/todos/:id", getTodoById);

  app.post("/lab5/todos", postNewTodo);
  app.delete("/lab5/todos/:id", deleteTodo);
  app.put("/lab5/todos/:id", updateTodo);
}