import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  startEdit,
  saveEdit,
  editingId,
  editingText,
  setEditingText,
  onToggle,
  onDelete,
}) {
  if (todos.length === 0) {
    return <p className="text-gray-500 text-center">No todos yet 😴</p>;
  }
  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => onToggle(todo.id)}
          onDelete={() => onDelete(todo.id)}
          startEdit={startEdit}
          saveEdit={saveEdit}
          editingId={editingId}
          editingText={editingText}
          setEditingText={setEditingText}
        />
      ))}
    </ul>
  );
}
