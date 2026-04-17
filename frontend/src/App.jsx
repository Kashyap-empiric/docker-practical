import React, { useEffect, useState } from "react";
import axios from "axios";

const URL = import.meta.env.VITE_API_URL;
const API = `${URL}/todos`;

const App = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchTodos = async () => {
    const { data } = await axios.get(API);
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = async () => {
    if (!text.trim()) return;

    if (editingId) {
      await axios.put(`${API}/${editingId}`, { text });
      setEditingId(null);
    } else {
      await axios.post(API, { text });
    }

    setText("");
    fetchTodos();
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEditingId(todo._id);
  };

  const toggleTodo = async (id, completed) => {
    await axios.put(`${API}/${id}`, { completed: !completed });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo App</h1>

      <div style={styles.inputContainer}>
        <input
          style={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter todo..."
        />
        <button style={styles.addBtn} onClick={handleSubmit}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      <ul style={styles.list}>
        {todos.map((todo) => (
          <li key={todo._id} style={styles.todoItem}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo._id, todo.completed)}
            />

            <span
              style={{
                ...styles.text,
                textDecoration: todo.completed ? "line-through" : "none",
                marginLeft: "10px",
              }}
            >
              {todo.text}
            </span>

            <div style={styles.actions}>
              <button style={styles.editBtn} onClick={() => handleEdit(todo)}>
                Edit
              </button>
              <button
                style={styles.deleteBtn}
                onClick={() => deleteTodo(todo._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Styles
const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    fontFamily: "Arial",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    fontSize: "16px",
  },
  addBtn: {
    padding: "10px 15px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  todoItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px",
    border: "1px solid #ddd",
    marginBottom: "10px",
    borderRadius: "5px",
  },
  text: {
    flex: 1,
    textAlign: "left",
    cursor: "pointer",
  },
  actions: {
    display: "flex",
    gap: "10px",
  },
  editBtn: {
    cursor: "pointer",
  },
  deleteBtn: {
    cursor: "pointer",
  },
};

export default App;
