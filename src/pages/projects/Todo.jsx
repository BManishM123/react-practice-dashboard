import { useState } from 'react';

function Todo() {

  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = (event) => {

    event.preventDefault();

    if (!task.trim()) {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask('');
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter(task => task.id !== id)
    );
   
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-lg-7">

          <h2 className="mb-4">
            Todo App
          </h2>

          <form
            onSubmit={addTask}
            className="d-flex mb-4"
          >

            <input
              type="text"
              className="form-control me-2"
              placeholder="Enter a task"
              value={task}
              onChange={(event) =>
                setTask(event.target.value)
              }
            />

            <button className="btn btn-primary">
              Add
            </button>

          </form>

          <div className="list-group">

            {tasks.map(task => (

              <div
                key={task.id}
                className="list-group-item d-flex justify-content-between"
              >

                <span>
                  {task.title}
                </span>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() =>
                    deleteTask(task.id)
                  }
                >
                  Delete
                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Todo;