interface PaginationProps{
    currentPage:number;
    totalPages:number;
    onPrevious: ()=>void;
    onNext: ()=>void;
}


 function Pagination(
    {currentPage,
        totalPages,
        onPrevious,
        onNext
}:PaginationProps){
return(
<div style={{ marginBottom: "20px" }}>
  <button
    disabled={currentPage === 1}
    onClick={onPrevious}
  >
    Previous
  </button>

  <span
    style={{
      margin: "0 10px"
    }}
  >
    Page {currentPage}
    {" / "}
    {totalPages}
  </span>

  <button
    disabled={
      currentPage === totalPages
    }
   onClick={onNext}
  >
    Next
  </button>

</div>
);
}

export default Pagination;