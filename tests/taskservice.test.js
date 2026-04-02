const {
  create,
  getPaginated,
  assignTask,
  findById,
  getByStatus,
  _reset,
} = require("../src/services/taskService");

beforeEach(() => {
  _reset(); // reset in-memory data before each test
});

describe("Task Service - Pagination", () => {

  test("should return correct first page (bug fix test)", () => {
    create({ title: "A" });
    create({ title: "B" });
    create({ title: "C" });

    const result = getPaginated(1, 2);

    expect(result.length).toBe(2);
    expect(result[0].title).toBe("A"); //  fails before fix
  });

  test("should return second page correctly", () => {
    create({ title: "A" });
    create({ title: "B" });
    create({ title: "C" });

    const result = getPaginated(2, 2);

    expect(result.length).toBe(1);
    expect(result[0].title).toBe("C");
  });

});

describe("Task Service - Assign Task", () => {

  test("should assign a task successfully", () => {
    const task = create({ title: "Task 1" });

    const updated = assignTask(task.id, "Ayush");

    expect(updated.assignee).toBe("Ayush");
  });

  test("should trim assignee name", () => {
    const task = create({ title: "Task 2" });

    const updated = assignTask(task.id, "  Ayush  ");

    expect(updated.assignee).toBe("Ayush");
  });

  test("should throw error for empty assignee", () => {
    const task = create({ title: "Task 3" });

    expect(() => {
      assignTask(task.id, "");
    }).toThrow("Assignee must be a non-empty string");
  });

  test("should throw error for non-string assignee", () => {
    const task = create({ title: "Task 4" });

    expect(() => {
      assignTask(task.id, 123);
    }).toThrow();
  });

  test("should return null if task not found", () => {
    const result = assignTask("invalid-id", "Ayush");

    expect(result).toBeNull();
  });

  test("should not allow re-assigning task", () => {
    const task = create({ title: "Task 5" });

    assignTask(task.id, "Ayush");

    expect(() => {
      assignTask(task.id, "Rahul");
    }).toThrow("Task is already assigned");
  });

});

describe("Task Service - getByStatus", () => {

  test("should return exact match status only", () => {
    create({ title: "Task 1", status: "todo" });
    create({ title: "Task 2", status: "done" });

    const result = getByStatus("todo");

    expect(result.length).toBe(1);
    expect(result[0].status).toBe("todo");
  });

});