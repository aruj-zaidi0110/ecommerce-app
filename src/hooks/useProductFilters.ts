import { useState } from "react";


export function useProductFilters(){
    const[searchTerm,setSearchTerm]=useState("");
    const[sortBy,setSortBy]=useState("");
    const[currentPage,setCurrentPage]= useState(1);

    const changeSearchTerm = (value:string)=>{
         setSearchTerm(value);
         setCurrentPage(1);
    }

    const changeSortBy = (value:string)=>{
      setSortBy(value);
      setCurrentPage(1);
    }
  
    return{
        searchTerm,
        sortBy,
        currentPage,
        changeSearchTerm,
        changeSortBy,
        setCurrentPage
    };
}



