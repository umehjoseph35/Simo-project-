import {
  useState,
  useReducer
} from "react";

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state,
        action.payload];

    case "DELETE":
      return state.filter((todo) => todo.id !== action.payload);

    case "EDIT":
      return state.map((todo) =>
        todo.id === action.payload.id
        ? {
          ...todo, text: action.payload.text
        }: todo
      );

    default:
      return state;
  }
}

export default function Todo() {
  const [text,
    setText] = useState("");
  const [editId,
    setEditId] = useState(null);

  const [todos,
    dispatch] = useReducer(reducer, []);

  const addTodo = () => {
    if (text.trim() === "") return;

    dispatch( {
      type: "ADD",
      payload: {
        id: Date.now(),
        text: text,
      },
    });

    setText("");
  };

  const deleteTodo = (id) => {
    dispatch( {
      type: "DELETE", payload: id
    });
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setText(todo.text);
  };

  const updateTodo = () => {
    if (text.trim() === "") return;

    dispatch( {
      type: "EDIT",
      payload: {
        id: editId,
        text: text,
      },
    });

    setEditId(null);
    setText("");
  };

  return (
    <div className="w-full h-[90vh] flex items-center justify-center bg-gradient-to-bl from-cyan-500 to-indigo-500">
      <div className="w-full max-w-sm mx-auto h-[70vh] bg-blue-100  rounded-lg shadow-sm shadow-gray-300 overflow-auto relative dark:bg-slate-800">
        <h1 className="font-bold font-sans text-xl text-slate-700 text-center p-3 sticky top-0 bg-blue-100">
          Todo Lists
        </h1>

        <div className="flex justify-center gap-2 p-4 sticky top-13 bg-blue-100">
          <input
          className="w-full font-mono font-medium border border-indigo-500 p-2 outline-indigo-500 rounded-sm"
          value={text}
          type="text"
          placeholder="Add todo..."
          onChange={(e) => setText(e.target.value)}
          />

        {editId ? (
          <button
            onClick={updateTodo}
            className="text-sm text-white px-3 bg-green-600 rounded-sm"
            >
            Update
          </button>
        ): (
          <button
            onClick={addTodo}
            className="text-sm text-white px-3 bg-indigo-600 rounded-sm"
            >
            Add
          </button>
        )}
      </div>

      <div className='px-3'>
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex gap-2 justify-between items-center mt-4 px-3 py-2 bg-indigo-700  rounded-sm"
            >
            <p className="font-bold text-md text-white">
              {todo.text}
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => startEdit(todo)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                Edit
              </button>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
                >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
}