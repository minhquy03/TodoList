export default function AddTodo({ input, setInput, onAdd, onKey }) {
  return (
    <div className="flex justify-center items-center gap-2">
      <input
        autoFocus
        type="text"
        value={input}
        className="border p-1 flex-1"
        placeholder="Nhập công việc..."
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKey}
      />
      <button
        onClick={onAdd}
        className="bg-blue-500 cursor-pointer text-white p-1.5 rounded"
      >
        Add
      </button>
    </div>
  );
}
