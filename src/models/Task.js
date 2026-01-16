class Task {
  constructor(id, title, description = "", completed = false) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.createdAt = new Date().toISOString();
  }

  static createFromData(data) {
    return new Task(data.id, data.title, data.description, data.completed);
  }
}

module.exports = Task;
