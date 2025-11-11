export default function TodoItem({
  todo,
  startEdit,
  saveEdit,
  editingId,
  editingText,
  setEditingText,
  onToggle,
  onDelete,
}) {
  return (
    <li className="flex justify-between items-center p-2 ">
      {editingId === todo.id ? (
        <>
          <input
            className="border p-1 flex-1 mr-2"
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
          />
          <button onClick={() => saveEdit(todo.id)} className="text-green-500">
            Save
          </button>
        </>
      ) : (
        <>
          <span
            onDoubleClick={onToggle}
            className={`flex-1 cursor-pointer ${
              todo.done ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.text}
          </span>
          {!todo.done ? (
            <button
              onClick={() => startEdit(todo)}
              className="text-blue-500  hover:text-blue-700 ml-2"
            >
              Edit
            </button>
          ) : null}

          <button
            onClick={onDelete}
            className="text-red-500 hover:text-red-700 ml-2"
          >
            Delete
          </button>
        </>
      )}
    </li>
  );
}
