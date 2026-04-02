const request = require("supertest");
const app = require("../src/app");
const taskService = require("../src/services/taskService");

beforeEach(() => {
  taskService._reset();
});

describe("PATCH /tasks/:id/assign", () => {

  test("should assign a task successfully", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task 1" });

    const id = createRes.body.id;

    const res = await request(app)
      .patch(`/tasks/${id}/assign`)
      .send({ assignee: "Ayush" });

    expect(res.statusCode).toBe(200);
    expect(res.body.assignee).toBe("Ayush");
  });

  test("should return 400 for empty assignee", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task 2" });

    const id = createRes.body.id;

    const res = await request(app)
      .patch(`/tasks/${id}/assign`)
      .send({ assignee: "" });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/non-empty/);
  });

  test("should return 400 if assignee is missing", async () => {
    const res = await request(app)
      .patch("/tasks/123/assign")
      .send({});

    expect(res.statusCode).toBe(400);
  });

  test("should return 400 if assignee is not string", async () => {
    const res = await request(app)
      .patch("/tasks/123/assign")
      .send({ assignee: 123 });

    expect(res.statusCode).toBe(400);
  });

  test("should return 404 if task does not exist", async () => {
    const res = await request(app)
      .patch("/tasks/invalid-id/assign")
      .send({ assignee: "Ayush" });

    expect(res.statusCode).toBe(404);
  });

  //  Already assigned
  test("should not allow assigning already assigned task", async () => {
    const createRes = await request(app)
      .post("/tasks")
      .send({ title: "Task 3" });

    const id = createRes.body.id;

    await request(app)
      .patch(`/tasks/${id}/assign`)
      .send({ assignee: "Ayush" });

    const res = await request(app)
      .patch(`/tasks/${id}/assign`)
      .send({ assignee: "Rahul" });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toMatch(/already assigned/);
  });

});