import { FC } from 'react';
import { Todo } from '../types/Todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}

const TodoItem: FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  const handleToggle = () => {
    onToggle(todo.id, !todo.completed);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo.id);
    }
  };

  const createdDate = new Date(todo.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="animate-slideIn bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border-l-4 border-purple-600">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            className="mt-1 w-5 h-5 rounded accent-purple-600 cursor-pointer"
            aria-label="Toggle todo completion"
          />
          <div className="flex-1 min-w-0">
            <h3
              className={`font-semibold text-lg ${
                todo.completed
                  ? 'text-gray-400 line-through'
                  : 'text-gray-800'
              }`}
            >
              {todo.title}
            </h3>
            {todo.description && (
              <p
                className={`mt-2 text-sm ${
                  todo.completed
                    ? 'text-gray-300 line-through'
                    : 'text-gray-600'
                }`}
              >
                {todo.description}
              </p>
            )}
            <p className="mt-2 text-xs text-gray-400">Created: {createdDate}</p>
          </div>
        </div>
        <button
          onClick={handleDelete}
          className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-150"
          aria-label="Delete todo"
          title="Delete this todo"
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
      {todo.completed && (
        <div className="mt-3 inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
          ✓ Completed
        </div>
      )}
    </div>
  );
};

export default TodoItem;
