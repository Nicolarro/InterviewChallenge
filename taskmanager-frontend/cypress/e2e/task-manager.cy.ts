describe('Task Manager - E2E Tests', () => {
  beforeEach(() => {
    // Clear all tasks before each test
    cy.clearTasks();
    // Visit the application
    cy.visit('/');
  });

  describe('Initial State', () => {
    it('should display the app title', () => {
      cy.get('h1').should('contain', 'Task Manager');
    });

    it('should show empty state when no tasks exist', () => {
      cy.contains('No tasks yet. Create one to get started!').should('be.visible');
    });

    it('should display the task input form', () => {
      cy.get('input[placeholder="Add a new task..."]').should('be.visible');
      cy.get('button').contains('Add Task').should('be.visible');
    });

    it('should have add button disabled when input is empty', () => {
      cy.get('button').contains('Add Task').should('be.disabled');
    });
  });

  describe('Creating Tasks', () => {
    it('should create a new task', () => {
      const taskTitle = 'Buy groceries';

      cy.get('input[placeholder="Add a new task..."]').type(taskTitle);
      cy.get('button').contains('Add Task').should('not.be.disabled');
      cy.get('button').contains('Add Task').click();

      cy.contains(taskTitle).should('be.visible');
      cy.get('input[placeholder="Add a new task..."]').should('have.value', '');
    });

    it('should create multiple tasks', () => {
      const tasks = ['Task 1', 'Task 2', 'Task 3'];

      tasks.forEach((task) => {
        cy.get('input[placeholder="Add a new task..."]').type(task);
        cy.get('button').contains('Add Task').click();
        cy.contains(task).should('be.visible');
      });

      cy.get('.task-item').should('have.length', 3);
    });

    it('should show task count after creating tasks', () => {
      cy.get('input[placeholder="Add a new task..."]').type('Test Task');
      cy.get('button').contains('Add Task').click();

      cy.contains('0 of 1 completed').should('be.visible');
    });

    it('should disable add button while submitting', () => {
      cy.get('input[placeholder="Add a new task..."]').type('Test Task');
      cy.get('button').contains('Add Task').click();
      
      // Button should be briefly disabled during submission
      cy.get('button').contains('Adding...').should('exist');
    });
  });

  describe('Task Display', () => {
    beforeEach(() => {
      // Create some tasks via API for testing
      cy.createTask('First Task');
      cy.createTask('Second Task');
      cy.visit('/');
    });

    it('should display all tasks', () => {
      cy.get('.task-item').should('have.length', 2);
      cy.contains('First Task').should('be.visible');
      cy.contains('Second Task').should('be.visible');
    });

    it('should display tasks with checkboxes', () => {
      cy.get('.task-checkbox').should('have.length', 2);
    });

    it('should display delete buttons for each task', () => {
      cy.get('.delete-button').should('have.length', 2);
    });
  });

  describe('Toggling Task Completion', () => {
    beforeEach(() => {
      cy.createTask('Complete this task');
      cy.visit('/');
    });

    it('should toggle task completion when checkbox is clicked', () => {
      // Initially unchecked
      cy.get('.task-checkbox').should('not.be.checked');
      cy.get('.task-title').should('not.have.class', 'completed');

      // Click to complete
      cy.get('.task-checkbox').click();
      cy.get('.task-checkbox').should('be.checked');
      cy.get('.task-title').should('have.class', 'completed');

      // Click again to uncomplete
      cy.get('.task-checkbox').click();
      cy.get('.task-checkbox').should('not.be.checked');
      cy.get('.task-title').should('not.have.class', 'completed');
    });

    it('should update completion count when toggling tasks', () => {
      cy.contains('0 of 1 completed').should('be.visible');

      cy.get('.task-checkbox').click();
      cy.contains('1 of 1 completed').should('be.visible');

      cy.get('.task-checkbox').click();
      cy.contains('0 of 1 completed').should('be.visible');
    });

    it('should apply strikethrough style to completed tasks', () => {
      cy.get('.task-checkbox').click();
      cy.get('.task-title.completed').should('have.css', 'text-decoration').and('include', 'line-through');
    });
  });

  describe('Deleting Tasks', () => {
    beforeEach(() => {
      cy.createTask('Task to delete');
      cy.visit('/');
    });

    it('should delete a task when delete button is clicked', () => {
      cy.contains('Task to delete').should('be.visible');
      cy.get('.delete-button').click();
      cy.contains('Task to delete').should('not.exist');
    });

    it('should show empty state after deleting all tasks', () => {
      cy.get('.delete-button').click();
      cy.contains('No tasks yet. Create one to get started!').should('be.visible');
    });

    it('should update task count after deletion', () => {
      cy.createTask('Another task');
      cy.visit('/');

      cy.contains('0 of 2 completed').should('be.visible');
      cy.get('.delete-button').first().click();
      cy.contains('0 of 1 completed').should('be.visible');
    });
  });

  describe('Complete User Workflow', () => {
    it('should complete a full task management workflow', () => {
      // Start with empty state
      cy.contains('No tasks yet').should('be.visible');

      // Add first task
      cy.get('input[placeholder="Add a new task..."]').type('Morning workout');
      cy.get('button').contains('Add Task').click();
      cy.contains('Morning workout').should('be.visible');

      // Add second task
      cy.get('input[placeholder="Add a new task..."]').type('Read a book');
      cy.get('button').contains('Add Task').click();
      cy.contains('Read a book').should('be.visible');

      // Add third task
      cy.get('input[placeholder="Add a new task..."]').type('Write code');
      cy.get('button').contains('Add Task').click();
      cy.contains('Write code').should('be.visible');

      // Verify count
      cy.contains('0 of 3 completed').should('be.visible');

      // Complete first task
      cy.contains('Morning workout').parent().parent().find('.task-checkbox').click();
      cy.contains('1 of 3 completed').should('be.visible');

      // Complete second task
      cy.contains('Read a book').parent().parent().find('.task-checkbox').click();
      cy.contains('2 of 3 completed').should('be.visible');

      // Delete completed task
      cy.contains('Morning workout').parent().parent().find('.delete-button').click();
      cy.contains('Morning workout').should('not.exist');
      cy.contains('1 of 2 completed').should('be.visible');

      // Uncomplete a task
      cy.contains('Read a book').parent().parent().find('.task-checkbox').click();
      cy.contains('0 of 2 completed').should('be.visible');
    });
  });

  describe('Loading State', () => {
    it('should show loading spinner while fetching tasks', () => {
      cy.intercept('GET', `${Cypress.env('apiUrl')}/tasks`, (req) => {
        req.reply((res) => {
          res.delay = 1000; // Delay response by 1 second
        });
      }).as('getTasks');

      cy.visit('/');
      cy.contains('Loading tasks...').should('be.visible');
      cy.wait('@getTasks');
      cy.contains('Loading tasks...').should('not.exist');
    });
  });

  describe('Error Handling', () => {
    it('should display error message when API fails', () => {
      cy.intercept('GET', `${Cypress.env('apiUrl')}/tasks`, {
        statusCode: 500,
        body: { message: 'Internal server error' },
      }).as('getTasksError');

      cy.visit('/');
      cy.wait('@getTasksError');
      cy.contains('An error occurred').should('be.visible');
    });

    it('should handle error when creating task fails', () => {
      cy.intercept('POST', `${Cypress.env('apiUrl')}/tasks`, {
        statusCode: 400,
        body: { message: 'Invalid request' },
      }).as('createTaskError');

      cy.get('input[placeholder="Add a new task..."]').type('Test Task');
      cy.get('button').contains('Add Task').click();
      
      cy.wait('@createTaskError');
      cy.get('.error-message').should('be.visible');
    });
  });

  describe('Responsive Design', () => {
    const viewports = [
      { device: 'mobile', width: 375, height: 667 },
      { device: 'tablet', width: 768, height: 1024 },
      { device: 'desktop', width: 1280, height: 720 },
    ];

    viewports.forEach(({ device, width, height }) => {
      it(`should be responsive on ${device}`, () => {
        cy.viewport(width, height);
        cy.visit('/');

        cy.get('h1').should('be.visible');
        cy.get('input[placeholder="Add a new task..."]').should('be.visible');
        cy.get('button').contains('Add Task').should('be.visible');
      });
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      cy.createTask('Accessible task');
      cy.visit('/');
    });

    it('should have proper ARIA labels', () => {
      cy.get('.task-checkbox').should('have.attr', 'aria-label');
      cy.get('.delete-button').should('have.attr', 'aria-label');
    });

    it('should be navigable with keyboard', () => {
      cy.get('input[placeholder="Add a new task..."]').focus().type('Keyboard task{enter}');
      cy.contains('Keyboard task').should('be.visible');
    });
  });
});
