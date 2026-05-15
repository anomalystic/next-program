import { fetchUserTodos } from '@/lib/api';
import { Todo } from '@/types/todo';

function TodoItem({ todo }: { todo: Todo }) {
  return (
    <li className="flex items-start gap-2 py-2 border-b border-gray-100 last:border-0">
      <span className={`mt-0.5 w-4 h-4 shrink-0 rounded-full border-2 flex items-center justify-center text-[10px] ${
        todo.completed ? 'border-green-400 bg-green-400 text-white' : 'border-yellow-400'
      }`}>
        {todo.completed ? '✓' : ''}
      </span>
      <span className={`text-sm leading-snug capitalize line-clamp-2 ${
        todo.completed ? 'text-gray-400 line-through' : 'text-gray-700'
      }`}>
        {todo.title}
      </span>
    </li>
  );
}

export default async function TodosSection({ userId }: { userId: string }) {
  let todos: Todo[] = [];
  try {
    todos = await fetchUserTodos(userId);
  } catch {
    return (
      <section className="mt-6">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-3">Todos</h2>
        <p className="text-sm text-red-400 bg-red-50 border border-red-100 rounded-lg p-4">Could not load todos.</p>
      </section>
    );
  }

  const pending = todos.filter((t) => !t.completed);
  const completed = todos.filter((t) => t.completed);

  return (
    <section className="mt-6">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">Todos</h2>
        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">{todos.length}</span>
      </div>
      {todos.length === 0 ? (
        <p className="text-sm text-gray-400 italic">No todos yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-yellow-200 p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-yellow-600">⏳ Pending</span>
              <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">{pending.length}</span>
            </div>
            {pending.length === 0 ? (
              <p className="text-xs text-gray-400 italic">All caught up!</p>
            ) : (
              <ul className="max-h-64 overflow-y-auto pr-1">
                {pending.map((t) => <TodoItem key={t.id} todo={t} />)}
              </ul>
            )}
          </div>
          <div className="bg-white rounded-xl border border-green-200 p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-green-600">✓ Completed</span>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">{completed.length}</span>
            </div>
            {completed.length === 0 ? (
              <p className="text-xs text-gray-400 italic">Nothing completed yet.</p>
            ) : (
              <ul className="max-h-64 overflow-y-auto pr-1">
                {completed.map((t) => <TodoItem key={t.id} todo={t} />)}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}