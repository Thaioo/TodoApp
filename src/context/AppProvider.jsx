import { createContext, useState } from "react"

export const AppContext =createContext();
const AppProvider = ({children}) => {
  const [selectedCategoryId,setSelectedCategoryId]=useState();
  const [todoList, setTodolist] = useState([
    {
      id: 1,
      name: "đi học",
      isImportant: false,
      isCompleted: true,
      isDeleted: false,
      category:'personal',
    },
    {
      id: 2,
      name: "đi ngủ",
      isImportant: true,
      isCompleted: false,
      isDeleted: false,
      category:'personal',
    },
    {
      id: 3,
      name: "đi chơi",
      isImportant: false,
      isCompleted: false,
      isDeleted: false,
      category:'travel',
    },
  ]);
  return (
    <AppContext.Provider value={{todoList,setTodolist,selectedCategoryId,setSelectedCategoryId}}>
      {children}
    </AppContext.Provider>
  )
}
export default AppProvider