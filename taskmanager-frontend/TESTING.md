# Cypress E2E Testing

This project includes comprehensive end-to-end testing using Cypress.

## 📦 Installation

Cypress is already included in the `package.json`. Install all dependencies:

```bash
npm install
```

## 🚀 Running Tests

### Prerequisites

Make sure both the backend and frontend are running:

**Terminal 1 - Backend:**
```bash
cd c:\InterviewChallenge\TaskManager.API
dotnet run
```

**Terminal 2 - Frontend:**
```bash
cd c:\InterviewChallenge\taskmanager-frontend
npm run dev
```

### Run Tests

**Option 1: Interactive Mode (Cypress Test Runner)**
```bash
npm run cypress:open
```
This opens the Cypress Test Runner UI where you can select and run individual tests.

**Option 2: Headless Mode (CI/CD)**
```bash
npm run cypress:run
```
Runs all tests in headless mode (no GUI).

**Option 3: Automated (starts dev server automatically)**
```bash
npm run test:e2e
```
This automatically starts the dev server, runs all tests, and shuts down.

**Option 4: Automated with Test Runner**
```bash
npm run test:e2e:open
```
Starts the dev server and opens the Cypress Test Runner.

## 📋 Test Suites

### 1. **task-manager.cy.ts** - UI/UX Tests
- ✅ Initial state and empty state display
- ✅ Creating tasks
- ✅ Task display and rendering
- ✅ Toggling task completion
- ✅ Deleting tasks
- ✅ Complete user workflows
- ✅ Loading states
- ✅ Error handling
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Accessibility features

### 2. **api-integration.cy.ts** - Backend API Tests
- ✅ GET /api/tasks endpoint
- ✅ POST /api/tasks endpoint with validation
- ✅ PUT /api/tasks/:id endpoint
- ✅ DELETE /api/tasks/:id endpoint
- ✅ CORS configuration
- ✅ Concurrent operations
- ✅ Error responses (400, 404, 500)

## 🛠️ Custom Commands

The following custom Cypress commands are available:

### `cy.clearTasks()`
Clears all tasks via the API (used in `beforeEach` hooks).

```typescript
cy.clearTasks();
```

### `cy.createTask(title)`
Creates a task via the API.

```typescript
cy.createTask('Buy groceries');
```

### `cy.getTasks()`
Gets all tasks from the API.

```typescript
cy.getTasks().then((tasks) => {
  console.log(tasks);
});
```

## 📊 Test Coverage

The test suite covers:

- **UI Components**: All React components
- **User Interactions**: Click, type, keyboard navigation
- **API Integration**: All CRUD endpoints
- **State Management**: Loading, error, success states
- **Responsive Design**: Mobile, tablet, desktop viewports
- **Accessibility**: ARIA labels, keyboard navigation
- **Error Scenarios**: Network failures, validation errors
- **Concurrent Operations**: Thread-safety testing

## 🎯 Configuration

Cypress configuration is in `cypress.config.ts`:

```typescript
{
  baseUrl: "http://localhost:3000",
  apiUrl: "http://localhost:5000/api", // Environment variable
  video: false,
  screenshotOnRunFailure: true,
  viewportWidth: 1280,
  viewportHeight: 720,
}
```

## 📸 Screenshots and Videos

- **Screenshots**: Captured on test failure (saved to `cypress/screenshots/`)
- **Videos**: Disabled by default (can enable in `cypress.config.ts`)

## 🔍 Debugging

### Debug in Interactive Mode
```bash
npm run cypress:open
```
Then select a test and use the time-travel debugger.

### Debug with Browser DevTools
Add `cy.debug()` or `cy.pause()` in your test:

```typescript
cy.get('.task-item').debug();
cy.pause();
```

### View Network Requests
All XHR/Fetch requests are visible in the Cypress Command Log.

## 📝 Best Practices

1. **Test Isolation**: Each test clears data with `cy.clearTasks()`
2. **Custom Commands**: Reusable API interactions
3. **Fixtures**: Mock data in `cypress/fixtures/`
4. **Selectors**: Use data attributes for stable selectors
5. **Wait Strategies**: Use `cy.wait()` with aliases for API calls

## 🚀 CI/CD Integration

For GitHub Actions, Azure DevOps, or other CI/CD:

```yaml
- name: Run Cypress tests
  run: npm run test:e2e
```

This command handles starting the server, running tests, and cleanup.

## 📚 Learn More

- [Cypress Documentation](https://docs.cypress.io)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Cypress API](https://docs.cypress.io/api/table-of-contents)

---

**Total Tests**: 40+ test cases covering all user flows and API endpoints
