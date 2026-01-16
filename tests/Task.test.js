const Task = require("../src/models/Task");

describe("Task Model", () => {
  test("should create a new task with correct properties", () => {
    const task = new Task(1, "Test Task", "Test Description");

    expect(task.id).toBe(1);
    expect(task.title).toBe("Test Task");
    expect(task.description).toBe("Test Description");
    expect(task.completed).toBe(false);
    expect(task.createdAt).toBeDefined();
  });

  test("should create task from data object", () => {
    const data = {
      id: 2,
      title: "Another Task",
      description: "Desc",
      completed: true,
    };
    const task = Task.createFromData(data);

    expect(task.id).toBe(2);
    expect(task.title).toBe("Another Task");
    expect(task.completed).toBe(true);
  });

  test("should have default values for optional properties", () => {
    const task = new Task(3, "Simple Task");

    expect(task.description).toBe("");
    expect(task.completed).toBe(false);
  });
});
