const Task = require("../models/Task");
const { readTasks, writeTasks } = require("../utils/fileStorage");

class TaskController {
  // CREATE - Tworzy nowe zadanie
  static createTask(req, res) {
    try {
      const { title, description } = req.body;

      if (!title) {
        return res.status(400).json({ error: "Title is required" });
      }

      const tasks = readTasks();
      const newId =
        tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

      const newTask = new Task(newId, title, description || "");
      tasks.push(newTask);
      writeTasks(tasks);

      res.status(201).json(newTask);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // READ - Pobiera wszystkie zadania
  static getAllTasks(req, res) {
    try {
      const tasks = readTasks();
      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // READ - Pobiera jedno zadanie po ID
  static getTaskById(req, res) {
    try {
      const { id } = req.params;
      const tasks = readTasks();
      const task = tasks.find((t) => t.id === parseInt(id));

      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }

      res.status(200).json(task);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // UPDATE - Aktualizuje zadanie
  static updateTask(req, res) {
    try {
      const { id } = req.params;
      const { title, description, completed } = req.body;
      const tasks = readTasks();
      const taskIndex = tasks.findIndex((t) => t.id === parseInt(id));

      if (taskIndex === -1) {
        return res.status(404).json({ error: "Task not found" });
      }

      if (title !== undefined) tasks[taskIndex].title = title;
      if (description !== undefined) tasks[taskIndex].description = description;
      if (completed !== undefined) tasks[taskIndex].completed = completed;

      writeTasks(tasks);
      res.status(200).json(tasks[taskIndex]);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE - Usuwa zadanie
  static deleteTask(req, res) {
    try {
      const { id } = req.params;
      const tasks = readTasks();
      const taskIndex = tasks.findIndex((t) => t.id === parseInt(id));

      if (taskIndex === -1) {
        return res.status(404).json({ error: "Task not found" });
      }

      const deletedTask = tasks.splice(taskIndex, 1);
      writeTasks(tasks);

      res.status(200).json({ message: "Task deleted", task: deletedTask[0] });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = TaskController;
