import { useContext, useMemo } from "react";
import "./FilterPanel.css";
import CategoryList from "./CategoryList";
import FilterList from "./FilterList"; 
import { AppContext } from "../context/AppProvider";
const FILTER_ITEMS = [
  {
    id: "all",
    label: "ALL",
    iconPath: "./public/inbox.png",
  },
  {
    id: "important",
    label: "Important",
    iconPath: "./public/flag.png",
  },
  {
    id: "completed",
    label: "Completed",
    iconPath: "./public/check.png",
  },
  {
    id: "deleted",
    label: "Deleted",
    iconPath: "./public/delete.png",
  },
];
const FilterPanel = ({
  selectedFilterId,
  setSelectedFilterId,
  searchText,
  setSearchText,
}) => {
  const {todoList}=useContext(AppContext);
  const countByFilterType = useMemo(() => {
    return todoList.reduce(
      (acc, cur) => {
        let newAcc = { ...acc };

        if (cur.isCompleted) {
          newAcc = { ...newAcc, completed: newAcc.completed + 1 };
        }
        if (cur.isImportant) {
          newAcc = { ...newAcc, important: newAcc.important + 1 };
        }
        if (cur.isDeleted) {
          newAcc = { ...newAcc, deleted: newAcc.deleted + 1 };
        }
        return newAcc;
      },
      { all: todoList.length, important: 0, completed: 0, deleted: 0 },
    );
  }, [todoList]);
  return (
    <div className="filter-panel">
      <input
        type="text"
        name="search-text"
        value={searchText}
        onChange={(e) => {
          setSearchText(e.target.value);
        }}
      />
      <FilterList filterItems={FILTER_ITEMS} selectedFilterId={selectedFilterId} setSelectedFilterId={setSelectedFilterId} countByFilterType={countByFilterType}></FilterList>
      <CategoryList todoList={todoList}></CategoryList>
    </div>
  );
};

export default FilterPanel;
