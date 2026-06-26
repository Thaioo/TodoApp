import "./FilterPanel.css";
const FilterList = ({filterItems,selectedFilterId,setSelectedFilterId,countByFilterType}) => {
   return (<div className="filter-container">
        {filterItems.map((filterItem) => {
          return (
            <div
              key={filterItem.id}
              className={`filter-item ${filterItem.id === selectedFilterId ? "selected" : ""}`}
              onClick={() => setSelectedFilterId(filterItem.id)}
            >
              <div className="filter-name">
                <img src={filterItem.iconPath} alt="" />
                <p>{filterItem.label}</p>
              </div>
              <p>{countByFilterType[filterItem.id]}</p>
            </div>
          );
        })}
      </div>)
}
export default FilterList