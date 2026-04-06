/**
 * End-to-End UI Tests for TODO Application
 * Tests critical user journeys using Page Object Model
 */
const { test, expect } = require('@playwright/test');
const { TodoPage } = require('./pages/TodoPage');

test.describe('TODO Application - Critical Journeys', () => {
  let todoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
    // Clear any existing todos to ensure test isolation
    await todoPage.clearAllTodos();
  });

  /**
   * Test 1: Create a new todo item
   * Verifies that users can add new todo items to the list
   */
  test('should create a new todo item', async ({ page }) => {
    // Verify empty state initially
    await expect(todoPage.emptyState).toBeVisible();

    // Add a new todo
    await todoPage.addTodo('Buy groceries');

    // Verify the todo appears in the list
    const todoTitle = todoPage.getTodoTitle(1);
    await expect(todoTitle).toBeVisible();
    await expect(todoTitle).toHaveText('Buy groceries');

    // Verify empty state is gone
    await expect(todoPage.emptyState).not.toBeVisible();
  });

  /**
   * Test 2: Edit an existing todo item
   * Verifies that users can modify the title of existing todos
   */
  test('should edit an existing todo item', async ({ page }) => {
    // Create a todo first
    await todoPage.addTodo('Original task');
    
    // Verify original todo exists
    await expect(todoPage.getTodoTitle(1)).toHaveText('Original task');

    // Edit the todo
    await todoPage.editTodo(1, 'Updated task');

    // Verify the title was updated
    await expect(todoPage.getTodoTitle(1)).toHaveText('Updated task');
  });

  /**
   * Test 3: Toggle todo completion status
   * Verifies that users can mark todos as complete/incomplete
   */
  test('should toggle todo completion status', async ({ page }) => {
    // Create a todo
    await todoPage.addTodo('Task to complete');

    // Verify todo is not completed initially
    const checkbox = todoPage.getTodoCheckbox(1);
    await expect(checkbox).not.toBeChecked();

    // Toggle completion
    await todoPage.toggleTodo(1);

    // Verify todo is now completed
    await expect(checkbox).toBeChecked();

    // Verify the title has strikethrough styling
    const todoTitle = todoPage.getTodoTitle(1);
    await expect(todoTitle).toHaveCSS('text-decoration', /line-through/);

    // Toggle back to incomplete
    await todoPage.toggleTodo(1);

    // Verify todo is unchecked again
    await expect(checkbox).not.toBeChecked();
  });

  /**
   * Test 4: Delete a todo item
   * Verifies that users can remove todos from the list
   */
  test('should delete a todo item', async ({ page }) => {
    // Create two todos
    await todoPage.addTodo('First todo');
    await todoPage.addTodo('Second todo');

    // Verify both todos exist
    await expect(todoPage.getTodoTitle(1)).toBeVisible();
    await expect(todoPage.getTodoTitle(2)).toBeVisible();

    // Delete the first todo
    await todoPage.deleteTodo(1);

    // After deletion, "Second todo" shifts to position 1
    // Verify only one todo remains and it's the second one
    const count = await todoPage.getTodoCount();
    expect(count).toBe(1);

    // Verify second todo still exists (now at position 1)
    await expect(todoPage.getTodoTitle(1)).toBeVisible();
    await expect(todoPage.getTodoTitle(1)).toHaveText('Second todo');
  });

  /**
   * Test 5: Handle error state when API fails
   * Verifies that the application displays appropriate error messages
   * when the backend API is unavailable or returns errors
   */
  test('should display error message when API fails', async ({ page }) => {
    // Intercept API requests and simulate failure
    await page.route('**/api/todos', (route) => {
      route.abort('failed');
    });

    // Navigate to the page (this will trigger the fetch)
    await todoPage.goto();

    // Verify error message is displayed
    await expect(todoPage.errorMessage).toBeVisible();
    await expect(todoPage.errorMessage).toContainText('Error loading todos');

    // Verify empty state and loading spinner are not visible
    await expect(todoPage.emptyState).not.toBeVisible();
    await expect(todoPage.loadingSpinner).not.toBeVisible();
  });
});
