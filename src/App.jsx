// import { useEffect, useState, useRef } from "react";

// function App() {
//   const [todo, setTodo] = useState("");
//   const [todoList, setTodoList] = useState(() => {
//     const localTodoList = localStorage.getItem("todoList");
//     return localTodoList ? JSON.parse(localTodoList) : [];
//   });
//   const [editIndex, setEditIndex] = useState(null);
//   const [editText, setEditText] = useState("");
//   const inputRef = useRef(null);
//   const [filter, setFilter] = useState("all");

//   useEffect(() => {
//     localStorage.setItem("todoList", JSON.stringify(todoList));
//   }, [todoList]);

//   function handleAddTodo() {
//     // 1️⃣ Kiểm tra nếu todo chưa được khởi tạo hoặc là chuỗi rỗng
//     if (!todo || todo.trim() === "") {
//       alert("Todo is empty!");
//       return;
//     }

//     // 2️⃣ Kiểm tra xem todo đã tồn tại trong danh sách chưa (tránh trùng lặp)
//     const isDuplicate = todoList.some(
//       (item) => item.todo.toLowerCase() === todo.trim().toLowerCase()
//     );
//     if (isDuplicate) {
//       alert("This todo already exists!");
//       return;
//     }

//     // 3️⃣ Giới hạn độ dài todo để tránh nhập quá dài
//     if (todo.trim().length > 50) {
//       alert("Todo is too long (max 50 characters)!");
//       return;
//     }

//     // 4️⃣ Thêm todo mới vào danh sách (trim để bỏ khoảng trắng thừa)
//     setTodoList((prev) => [...prev, { todo: todo.trim(), done: false }]);

//     // 5️⃣ Xóa input sau khi thêm
//     setTodo("");

//     inputRef.current?.focus();
//   }

//   function handleKeyDown(e) {
//     if (e.key === "Enter") {
//       handleAddTodo();
//     }
//   }

//   function startEditing(item, index) {
//     setEditIndex(index);
//     setEditText(item.todo);
//   }

//   function handleSaveEdit(index1) {
//     if (!editText || editText.trim() === "") {
//       alert("Todo is empty!");
//       return;
//     }

//     if (editText.trim().length > 50) {
//       alert("Todo is too long (max 50 characters)!");
//       return;
//     }

//     setTodoList((prev) =>
//       prev.map((item, index) =>
//         index === index1 ? { ...item, todo: editText.trim() } : item
//       )
//     );

//     setEditIndex(null);
//     setEditText("");
//   }

//   function deleteTodo(index) {
//     if (window.confirm("Are you sure you want to delete this todo?")) {
//       setTodoList((prev) => prev.filter((_, i) => i !== index));
//     } else return;
//   }

//   function handleToggleDone(index) {
//     setTodoList((prev) =>
//       prev.map((item, i) =>
//         i === index ? { ...item, done: !item.done } : item
//       )
//     );
//   }

//   const filteredTodoList = Array.isArray(todoList)
//     ? todoList.filter((item) => {
//         // đảm bảo item tồn tại và có thuộc tính done
//         const doneStatus = !!item.done; // convert undefined/null thành boolean

//         switch (filter) {
//           case "done":
//             return doneStatus;
//           case "notDone":
//             return !doneStatus;
//           case "all":
//           default:
//             return true; // bất kỳ giá trị filter nào không hợp lệ cũng trả về tất cả
//         }
//       })
//     : []; // nếu todoList không phải mảng thì trả về mảng rỗng

//   return (
//     <div className="flex flex-col justify-center items-center h-screen">
//       <div className="flex gap-2">
//         <input
//           ref={inputRef}
//           autoFocus
//           type="text"
//           className="border border-gray-300 p-2 w-full"
//           value={todo}
//           onChange={(e) => setTodo(e.target.value)}
//           onKeyDown={handleKeyDown}
//         />
//         <button
//           className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//           onClick={handleAddTodo}
//         >
//           Add
//         </button>
//       </div>

//       <h1 className="text-2xl font-bold mt-5">Todo List</h1>

//       <div className="flex gap-2 mt-5">
//         <button
//           onClick={() => setFilter("done")}
//           className="bg-red-500 hover:bg-red-700 text-white p-1 rounded"
//         >
//           Done
//         </button>
//         <button
//           onClick={() => setFilter("notDone")}
//           className="bg-red-500 hover:bg-red-700 text-white p-1 rounded"
//         >
//           Not Done
//         </button>
//         <button
//           onClick={() => setFilter("all")}
//           className="bg-red-500 hover:bg-red-700 text-white p-1 rounded"
//         >
//           All
//         </button>
//       </div>

//       <ul className="mt-5">
//         {filteredTodoList.map((item, index) => (
//           <li
//             className="flex gap-10 justify-between items-center border-b border-gray-300 p-2"
//             key={index}
//           >
//             {editIndex === index ? (
//               <>
//                 <input
//                   type="text"
//                   className="border border-gray-300 p-2 w-full"
//                   value={editText}
//                   onChange={(e) => setEditText(e.target.value)}
//                 />
//                 <button
//                   onClick={() => handleSaveEdit(index)}
//                   className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//                 >
//                   Save
//                 </button>
//               </>
//             ) : (
//               <div className="flex gap-2 ">
//                 <span
//                   style={{ cursor: "default" }}
//                   onDoubleClick={() => {
//                     handleToggleDone(index);
//                   }}
//                   className={` ${
//                     item.done ? "line-through text-gray-500" : ""
//                   }`}
//                 >
//                   {item.todo}
//                 </span>
//                 {!item.done ? (
//                   <button
//                     onClick={() => startEditing(item, index)}
//                     className="text-blue-500 cursor-pointer"
//                   >
//                     Edit
//                   </button>
//                 ) : null}
//                 <button
//                   onClick={() => deleteTodo(index)}
//                   className="text-red-500 cursor-pointer"
//                 >
//                   X
//                 </button>
//               </div>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import AddTodo from "./components/AddToDo";
import TodoList from "./components/TodoList";

export default function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleAdd() {
    // 1️⃣ Kiểm tra nếu todo chưa được khởi tạo hoặc là chuỗi rỗng
    if (!input || input.trim() === "") {
      alert("todos is empty!");
      return;
    }

    // 2️⃣ Kiểm tra xem todos đã tồn tại trong danh sách chưa (tránh trùng lặp)
    const isDuplicate = todos.some(
      (item) => item.text.toLowerCase() === input.trim().toLowerCase()
    );
    if (isDuplicate) {
      alert("This todos already exists!");
      return;
    }

    // 3️⃣ Giới hạn độ dài todos để tránh nhập quá dài
    if (input.trim().length > 50) {
      alert("Todo is too long (max 50 characters)!");
      return;
    }
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: input.trim(), done: false },
    ]);
    setInput("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleAdd();
    }
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure?")) {
      setTodos((prev) => prev.filter((item) => item.id !== id));
    }
  }

  function startEdit(todo) {
    setEditingId(todo.id);
    setEditingText(todo.text);
  }

  function saveEdit(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: editingText } : todo
      )
    );
    setEditingId(null);
    setEditingText("");
  }

  const filteredTodos = Array.isArray(todos)
    ? todos.filter((item) => {
        // đảm bảo item tồn tại và có thuộc tính done
        const doneStatus = !!item.done; // convert undefined/null thành boolean

        switch (filter) {
          case "done":
            return doneStatus;
          case "notDone":
            return !doneStatus;
          case "all":
          default:
            return true; // bất kỳ giá trị filter nào không hợp lệ cũng trả về tất cả
        }
      })
    : []; // nếu todoList không phải mảng thì trả về mảng rỗng

  return (
    <div className="flex gap-2 flex-col h-screen justify-center items-center">
      <AddTodo
        input={input}
        setInput={setInput}
        onAdd={handleAdd}
        onKey={handleKeyDown}
      />
      <h1 className="text-2xl font-bold mt-5">Todo List</h1>{" "}
      <div className="flex gap-2 mt-5">
        {" "}
        <button
          onClick={() => setFilter("done")}
          className="bg-red-500 hover:bg-red-700 text-white p-1 rounded"
        >
          Done
        </button>
        <button
          onClick={() => setFilter("notDone")}
          className="bg-red-500 hover:bg-red-700 text-white p-1 rounded"
        >
          Not Done
        </button>
        <button
          onClick={() => setFilter("all")}
          className="bg-red-500 hover:bg-red-700 text-white p-1 rounded"
        >
          All
        </button>
      </div>
      <TodoList
        todos={filteredTodos}
        startEdit={startEdit}
        saveEdit={saveEdit}
        editingId={editingId}
        editingText={editingText}
        setEditingText={setEditingText}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </div>
  );
}
