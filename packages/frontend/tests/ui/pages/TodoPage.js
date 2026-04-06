/**
 * Page Object Model for TODO application
 * Encapsulates selectors and interaction methods for better test maintainability
 */
class TodoPage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.addButton = page.getByTestId('add-todo-button');
    this.emptyState = page.getByTestId('empty-state');
    this.errorMessage = page.getByTestId('error-message');
    this.loadingSpinner = page.getByTestId('loading-spinner');
  }

  /**
   * Navigate to the TODO app
   */
  async goto() {
    await this.page.goto('/');
    // Wait for initial load to complete
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Clear all existing todos
   */
  async clearAllTodos() {
    // Keep deleting the first todo until none remain
    let count = await this.getTodoCount();
    while (count > 0) {
      const deleteButton = this.page.locator('[data-testid^="delete-todo-button-"]').first();
      if (await deleteButton.count() > 0) {
        await deleteButton.click();
        // Wait for the deletion to complete by checking the count decreased
        await this.page.waitForTimeout(500);
      }
      count = await this.getTodoCount();
    }
    // Final wait to ensure empty state renders
    await this.page.waitForTimeout(300);
  }

  /**
   * Add a new todo item
   * @param {string} title - The title of the todo
   */
  async addTodo(title) {
    await this.newTodoInput.fill(title);
    await this.addButton.click();
    // Wait for the todo to appear in the list
    await this.page.waitForTimeout(500);
  }

  /**
   * Get a todo item element by its position (1-based)
   * @param {number} position - The position of the todo (1 = first, 2 = second, etc.)
   */
  getTodoItemByPosition(position) {
    return this.page.locator('[data-testid^="todo-item-"]').nth(position - 1);
  }

  /**
   * Get todo title element by position (1-based)
   * @param {number} position - The position of the todo
   */
  getTodoTitle(position) {
    return this.page.locator('[data-testid^="todo-title-"]').nth(position - 1);
  }

  /**
   * Get todo checkbox element by position (1-based)
   * @param {number} position - The position of the todo
   */
  getTodoCheckbox(position) {
    return this.page.locator('[data-testid^="toggle-todo-"]').nth(position - 1).locator('input[type="checkbox"]');
  }

  /**
   * Get a todo item element by its ID (for backward compatibility)
   * @param {number} id - The todo ID
   */
  getTodoItem(id) {
    return this.page.getByTestId(`todo-item-${id}`);
  }

  /**
   * Toggle todo completion status by position (1-based)
   * @param {number} position - The position of the todo
   */
  async toggleTodo(position) {
    await this.getTodoCheckbox(position).click();
    await this.page.waitForTimeout(300);
  }

  /**
   * Click the edit button for a todo by position (1-based)
   * @param {number} position - The position of the todo
   */
  async startEditingTodo(position) {
    await this.page.locator('[data-testid^="edit-todo-button-"]').nth(position - 1).click();
    await this.page.waitForTimeout(200);
  }

  /**
   * Edit a todo's title by position (1-based)
   * @param {number} position - The position of the todo
   * @param {string} newTitle - The new title
   */
  async editTodo(position, newTitle) {
    await this.startEditingTodo(position);
    
    const editInput = this.page.locator('[data-testid^="edit-todo-input-"]').nth(position - 1).locator('input');
    await editInput.clear();
    await editInput.fill(newTitle);
    
    await this.page.locator('[data-testid^="save-todo-button-"]').nth(position - 1).click();
    await this.page.waitForTimeout(300);
  }

  /**
   * Delete a todo item by position (1-based)
   * @param {number} position - The position of the todo
   */
  async deleteTodo(position) {
    await this.page.locator('[data-testid^="delete-todo-button-"]').nth(position - 1).click();
    await this.page.waitForTimeout(300);
  }

  /**
   * Get the count of todos in the list
   */
  async getTodoCount() {
    const todos = await this.page.locator('[data-testid^="todo-item-"]').all();
    return todos.length;
  }

  /**
   * Check if a todo has completed styling by position (1-based)
   * @param {number} position - The position of the todo
   */
  async isTodoCompleted(position) {
    const checkbox = this.getTodoCheckbox(position);
    return await checkbox.isChecked();
  }

  /**
   * Wait for error state to be visible
   */
  async waitForError() {
    await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
  }

  /**
   * Check if empty state is visible
   */
  async isEmptyStateVisible() {
    return await this.emptyState.isVisible();
  }
}

module.exports = { TodoPage };
