import {
  useReducer,
  useState
} from "react";



function reducer(state, action) {
  if (action.type === "ADD") {
    return [...state,
      action.payload];
  }

  if (action.type === "DELETE") {
    return state.filter((todo) => todo.id !== action.payload);
  }

  return state;
}

export default function Todo() {
  const [text,
    setText] = useState("");
  const [todos,
    dispatch] = useReducer(reducer, []);

  const addTodo = () => {
    dispatch( {
      type: "ADD",
      payload: {
        id: Date.now(), text
      },
    });
    setText("");
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Todo List</h1>

      <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      className="border p-2 mt-3"
      />

    <button
      onClick={addTodo}
      className="ml-3 bg-green-600 text-white px-4 py-2 rounded"
      >
      Add
    </button>

    {todos.map((todo) => (
      <div key={todo.id} className="flex justify-between mt-3">
        <p>
          {todo.text}
        </p>
        <button
          onClick={() => dispatch( { type: "DELETE", payload: todo.id })}
          className="bg-red-600 text-white px-3 py-1 rounded"
          >
          Delete
        </button>
      </div>
    ))}
  </div>
);
}