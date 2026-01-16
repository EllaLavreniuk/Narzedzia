const {
  readTasks,
  writeTasks,
  ensureDataFile,
} = require("../src/utils/fileStorage");
const fs = require("fs");
const path = require("path");

describe("File Storage Utility", () => {
  const testDataFile = path.join(__dirname, "test_tasks.json");

  beforeEach(() => {
    // Cleanup before each test
    if (fs.existsSync(testDataFile)) {
      fs.unlinkSync(testDataFile);
    }
  });

  test("ensureDataFile should create data directory and file if they do not exist", () => {
    ensureDataFile();
    expect(fs.existsSync(path.join(__dirname, "..", "data"))).toBe(true);
  });

  test("readTasks should return empty array when file is empty", () => {
    ensureDataFile();
    const tasks = readTasks();
    expect(Array.isArray(tasks)).toBe(true);
  });

  test("writeTasks should store and retrieve tasks correctly", () => {
    const testTasks = [
      { id: 1, title: "Task 1", description: "Desc 1", completed: false },
      { id: 2, title: "Task 2", description: "Desc 2", completed: true },
    ];

    writeTasks(testTasks);
    const retrievedTasks = readTasks();

    expect(retrievedTasks).toEqual(testTasks);
    expect(retrievedTasks.length).toBe(2);
  });

  afterEach(() => {
    // Cleanup after each test
    if (fs.existsSync(testDataFile)) {
      fs.unlinkSync(testDataFile);
    }
  });
});
