// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Custom command to clear all tasks via API
Cypress.Commands.add("clearTasks", () => {
  cy.request({
    method: "GET",
    url: `${Cypress.env("apiUrl")}/tasks`,
    failOnStatusCode: false,
  }).then((response) => {
    if (response.status === 200 && response.body.length > 0) {
      response.body.forEach((task: { id: string }) => {
        cy.request("DELETE", `${Cypress.env("apiUrl")}/tasks/${task.id}`);
      });
    }
  });
});

// Custom command to create a task via API
Cypress.Commands.add("createTask", (title: string) => {
  return cy
    .request({
      method: "POST",
      url: `${Cypress.env("apiUrl")}/tasks`,
      body: { title },
    })
    .then((response) => response.body);
});

// Custom command to get all tasks
Cypress.Commands.add("getTasks", () => {
  return cy
    .request({
      method: "GET",
      url: `${Cypress.env("apiUrl")}/tasks`,
    })
    .then((response) => response.body);
});

declare global {
  namespace Cypress {
    interface Chainable {
      clearTasks(): Chainable<void>;
      createTask(title: string): Chainable<any>;
      getTasks(): Chainable<any>;
    }
  }
}

export {};
