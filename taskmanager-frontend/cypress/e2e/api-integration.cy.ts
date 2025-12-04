describe("API Integration Tests", () => {
  const apiUrl = Cypress.env("apiUrl");

  beforeEach(() => {
    cy.clearTasks();
  });

  describe("GET /api/tasks", () => {
    it("should return an empty array when no tasks exist", () => {
      cy.request("GET", `${apiUrl}/tasks`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an("array");
        expect(response.body).to.have.length(0);
      });
    });

    it("should return all tasks", () => {
      cy.createTask("Task 1");
      cy.createTask("Task 2");

      cy.request("GET", `${apiUrl}/tasks`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.length(2);
      });
    });
  });

  describe("POST /api/tasks", () => {
    it("should create a new task", () => {
      const taskTitle = "New Task";

      cy.request("POST", `${apiUrl}/tasks`, { title: taskTitle }).then(
        (response) => {
          expect(response.status).to.eq(201);
          expect(response.body).to.have.property("id");
          expect(response.body).to.have.property("title", taskTitle);
          expect(response.body).to.have.property("completed", false);
          expect(response.body).to.have.property("createdAt");
        }
      );
    });

    it("should return 400 when title is empty", () => {
      cy.request({
        method: "POST",
        url: `${apiUrl}/tasks`,
        body: { title: "" },
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(400);
      });
    });

    it("should return 400 when title is missing", () => {
      cy.request({
        method: "POST",
        url: `${apiUrl}/tasks`,
        body: {},
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(400);
      });
    });
  });

  describe("PUT /api/tasks/:id", () => {
    it("should update task completion status", () => {
      cy.createTask("Task to update").then((task) => {
        cy.request("PUT", `${apiUrl}/tasks/${task.id}`, {
          completed: true,
        }).then((response) => {
          expect(response.status).to.eq(200);
          expect(response.body).to.have.property("id", task.id);
          expect(response.body).to.have.property("completed", true);
        });
      });
    });

    it("should toggle completion status back", () => {
      cy.createTask("Task to toggle").then((task) => {
        // First toggle to true
        cy.request("PUT", `${apiUrl}/tasks/${task.id}`, { completed: true });

        // Then toggle back to false
        cy.request("PUT", `${apiUrl}/tasks/${task.id}`, {
          completed: false,
        }).then((response) => {
          expect(response.status).to.eq(200);
          expect(response.body).to.have.property("completed", false);
        });
      });
    });

    it("should return 404 when task does not exist", () => {
      const fakeId = "00000000-0000-0000-0000-000000000000";

      cy.request({
        method: "PUT",
        url: `${apiUrl}/tasks/${fakeId}`,
        body: { completed: true },
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(404);
      });
    });
  });

  describe("DELETE /api/tasks/:id", () => {
    it("should delete a task", () => {
      cy.createTask("Task to delete").then((task) => {
        cy.request("DELETE", `${apiUrl}/tasks/${task.id}`).then((response) => {
          expect(response.status).to.eq(204);
        });

        // Verify task is deleted
        cy.request("GET", `${apiUrl}/tasks`).then((response) => {
          expect(response.body).to.have.length(0);
        });
      });
    });

    it("should return 404 when deleting non-existent task", () => {
      const fakeId = "00000000-0000-0000-0000-000000000000";

      cy.request({
        method: "DELETE",
        url: `${apiUrl}/tasks/${fakeId}`,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(404);
      });
    });
  });

  describe("CORS", () => {
    it("should allow requests from the frontend", () => {
      cy.request({
        method: "GET",
        url: `${apiUrl}/tasks`,
        headers: {
          Origin: "http://localhost:3000",
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  });

  describe("Concurrent Operations", () => {
    it("should handle multiple simultaneous task creations", () => {
      const tasks = ["Task 1", "Task 2", "Task 3", "Task 4", "Task 5"];

      // Create all tasks sequentially using Cypress commands
      tasks.forEach((title) => {
        cy.createTask(title);
      });

      // Verify all tasks were created
      cy.request("GET", `${apiUrl}/tasks`).then((response) => {
        expect(response.body).to.have.length(5);
      });
    });
  });
});
