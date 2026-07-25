interface SortOption{
    label:string;
    value:string;
}

interface SortOptionProps{
    value:string;
    options:SortOption[];
    onChange:(value:string)=>void;
}

function SortDropdown({
    value,
    options,
    onChange
}:SortOptionProps){
    return(
         <div style={{marginBottom:"20px"}}>
          <label>Sort By: &nbsp;</label>
          <select value={value} onChange={(e)=>
            onChange(e.target.value)
            }>
                {
                    options.map(option=>(
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))
                }
           
          </select>
        </div>
    );
}

export default SortDropdown;

