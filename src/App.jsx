import { useContext, useMemo, useRef, useState } from "react";
import "./App.css";
import TodoItem from "./components/TodoItem";
import SideBar from "./components/SideBar";
import FilterPanel from "./components/FilterPanel";
import { AppContext } from "./context/AppProvider";

function App() {
  // const [todoList, setTodolist] = useState([
  //   {
  //     id: 1,
  //     name: "đi học",
  //     isImportant: false,
  //     isCompleted: true,
  //     isDeleted: false,
  //     category:'personal',
  //   },
  //   {
  //     id: 2,
  //     name: "đi ngủ",
  //     isImportant: true,
  //     isCompleted: false,
  //     isDeleted: false,
  //     category:'personal',
  //   },
  //   {
  //     id: 3,
  //     name: "đi chơi",
  //     isImportant: false,
  //     isCompleted: false,
  //     isDeleted: false,
  //     category:'travel',
  //   },
  // ]);
  const {selectedCategoryId,todoList,setTodolist}=useContext(AppContext);
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeTodoId, setActiveTodoId] = useState();
  const activeTodoItem = todoList.find((todo) => todo.id === activeTodoId);
  const [selectedFilterId, setSelectedFilterId] = useState("all");

    const [searchText,setSearchText]=useState('');
  const handleCopletedCheckboxChange = (todoId) => {
    const newTodoList = todoList.map((todo) => {
      if (todo.id === todoId) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setTodolist(newTodoList);
  };

  const inputRef = useRef();

  const handleTodoItemClick = (todoId) => {
    setShowSidebar(true);
    setActiveTodoId(todoId);
  };

  const handleTodoItemChange = (newTodo) => {
    const newTodoList = todoList.map((todo) => {
      if (todo.id === newTodo.id) {
        return newTodo;
      }
      return todo;
    });
    setTodolist(newTodoList);
  };

  const filteredtodos = useMemo(()=>{
    return todoList.filter((todo) => {
      if(!todo.name.includes(searchText)){
        return false;
      }
      if(selectedCategoryId && todo.category!==selectedCategoryId){
        return false;
      }
      switch (selectedFilterId) {
        case "all":
          return true;
        case "important":
          return todo.isImportant;
        case "completed":
          return todo.isCompleted;
        case "deleted":
          return todo.isDeleted;
        default:
          return true;
      }
    })
  },[todoList,selectedFilterId,searchText,selectedCategoryId]);

  return (
    <div className="container">
      <FilterPanel
        selectedFilterId={selectedFilterId}
        setSelectedFilterId={setSelectedFilterId}
        // todoList={todoList}
        searchText={searchText}
        setSearchText={setSearchText}
      ></FilterPanel>
      <div className="main-content">
        <input
          ref={inputRef}
          type="text"
          name="add new task"
          placeholder="add new task"
          className="task-input"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const value = e.target.value;
              console.log(value);
              setTodolist([
                ...todoList,
                {
                  id: crypto.randomUUID,
                  name: value,
                  isCompleted: false,
                  isImportant: false,
                  isDeleted: false,
                  category:'personal',
                },
              ]);
              inputRef.current.value = "";
            }
          }}
        ></input>
        <div>{filteredtodos.map((todo) => {
      return (
        <TodoItem
          id={todo.id}
          name={todo.name}
          key={todo.id}
          isImportant={todo.isImportant}
          isCompleted={todo.isCompleted}
          handleCopletedCheckboxChange={handleCopletedCheckboxChange}
          handleTodoItemClick={handleTodoItemClick}
        ></TodoItem>
      );
    })}</div>
        {showSidebar && (
          <SideBar
            todoItem={activeTodoItem}
            handleTodoItemChange={handleTodoItemChange}
            key={activeTodoId}
            setShowSidebar={setShowSidebar}
          ></SideBar>
        )}
      </div>
    </div>
  );
}

export default App;
