interface SearchBoxProps{
    value:string;
    placeholder:string;
    onChange: (value:string)=>void;
}

function SearchBox({
    value,
    placeholder,
    onChange
}:SearchBoxProps){
      return(
        <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e)=>onChange(e.target.value)}
        style={{
                padding: "8px",
                width: "300px",
                marginBottom: "20px"
            }}
        />

      );
}

export default SearchBox;