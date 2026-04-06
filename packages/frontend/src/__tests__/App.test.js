import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from '../App';

// Create a test query client
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Mock fetch for tests
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve([]),
  })
);

test('renders TODO App heading', async () => {
  const testQueryClient = createTestQueryClient();

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  const headingElement = await screen.findByText(/TODO App/i);
  expect(headingElement).toBeInTheDocument();
});

test('should delete a todo when delete button is clicked', async () => {
  const user = userEvent.setup();
  const testQueryClient = createTestQueryClient();

  // Mock fetch to return one todo initially
  const mockTodos = [{ id: 1, title: 'Test todo', completed: false }];
  global.fetch.mockImplementation((url, options) => {
    if (options?.method === 'DELETE') {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
      });
    }
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockTodos),
    });
  });

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  // Wait for the todo to be rendered
  const todoText = await screen.findByText('Test todo');
  expect(todoText).toBeInTheDocument();

  // Find and click the delete button (second icon button in the row)
  const deleteButtons = screen.getAllByRole('button', { name: '' });
  // Filter to only icon buttons (small size, no text content)
  const iconButtons = deleteButtons.filter(btn => btn.textContent === '');
  // The delete button is the second icon button (after edit)
  const deleteButton = iconButtons[1];
  
  await user.click(deleteButton);

  // Verify that DELETE fetch was called with the correct URL
  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/todos/1'),
      expect.objectContaining({ method: 'DELETE' })
    );
  });
});

test('should display correct stats for incomplete and completed todos', async () => {
  const testQueryClient = createTestQueryClient();

  // Mock fetch to return mixed todos (some completed, some incomplete)
  const mockTodos = [
    { id: 1, title: 'Todo 1', completed: false },
    { id: 2, title: 'Todo 2', completed: true },
    { id: 3, title: 'Todo 3', completed: false },
    { id: 4, title: 'Todo 4', completed: true },
    { id: 5, title: 'Todo 5', completed: true },
  ];
  global.fetch.mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(mockTodos),
  });

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  // Wait for todos to load
  await screen.findByText('Todo 1');

  // Verify stats: 2 incomplete, 3 completed
  expect(screen.getByText('2 items left')).toBeInTheDocument();
  expect(screen.getByText('3 completed')).toBeInTheDocument();
});

test('should display empty state message when no todos exist', async () => {
  const testQueryClient = createTestQueryClient();

  // Mock fetch to return empty array
  global.fetch.mockResolvedValue({
    ok: true,
    json: () => Promise.resolve([]),
  });

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  // Wait for loading to complete and verify empty state message is shown
  await waitFor(() => {
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });
});

test('should display error message when API fetch fails', async () => {
  const testQueryClient = createTestQueryClient();

  // Mock fetch to reject/fail
  global.fetch.mockRejectedValue(new Error('API Error'));

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  // Wait for error message to appear
  await waitFor(() => {
    expect(screen.getByText(/error loading todos/i)).toBeInTheDocument();
  });
});

test('should edit a todo when edit button is clicked', async () => {
  const user = userEvent.setup();
  const testQueryClient = createTestQueryClient();

  // Mock fetch to return one todo initially
  const mockTodos = [{ id: 1, title: 'Original todo', completed: false }];
  global.fetch.mockImplementation((url, options) => {
    if (options?.method === 'PUT') {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ id: 1, title: 'Updated todo', completed: false }),
      });
    }
    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockTodos),
    });
  });

  render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );

  // Wait for the todo to be rendered
  const todoText = await screen.findByText('Original todo');
  expect(todoText).toBeInTheDocument();

  // Find and click the edit button (first icon button in the row)
  const allButtons = screen.getAllByRole('button', { name: '' });
  // Filter to only icon buttons (no text content)
  const iconButtons = allButtons.filter(btn => btn.textContent === '');
  // The edit button is the first icon button
  const editButton = iconButtons[0];
  
  await user.click(editButton);

  // An input field should appear for editing
  const editInput = screen.getByDisplayValue('Original todo');
  expect(editInput).toBeInTheDocument();

  // Clear and type new title
  await user.clear(editInput);
  await user.type(editInput, 'Updated todo');

  // Find and click save button
  const saveButton = screen.getByRole('button', { name: /save/i });
  await user.click(saveButton);

  // Verify that PUT fetch was called with the correct URL and data
  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/todos/1'),
      expect.objectContaining({
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Updated todo' }),
      })
    );
  });
});

afterEach(() => {
  jest.clearAllMocks();
});
