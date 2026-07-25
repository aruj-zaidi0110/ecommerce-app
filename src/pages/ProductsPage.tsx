import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState,AppDispatch } from "../store/store";
import { fetchProducts } from "../features/products/productSlice";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useDebounce } from "../hooks/useDebounce";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import Pagination from "../components/Pagination";
import ProductCard from "../components/ProductCard";
import SearchBox from "../components/SearchBox";
import SortDropdown from "../components/SortDropdown";
import { useProductActions } from "../hooks/useProductActions";
import { useProductFilters } from "../hooks/useProductFilters";

function ProductsPage(){
   const dispatch = useDispatch<AppDispatch>();
   const {products,loading,error,totalCount,pageSize} = useSelector((state:RootState)=> state.products);
   const role = useSelector((state:RootState)=> state.auth.role);
   const {
        searchTerm,
        sortBy,
        currentPage,
        changeSearchTerm,
        changeSortBy,
        setCurrentPage
    } = useProductFilters();

   const totalPages =
  Math.ceil(
    totalCount / pageSize
  );

  const debouncedSearchTerm = useDebounce(searchTerm.trim(),500);
  useDocumentTitle("Products");
  const {handleDelete,handleAddToCart} = useProductActions(currentPage,pageSize,sortBy,searchTerm);
  useEffect(() => {
  dispatch(
    fetchProducts({
      pageNumber:currentPage,
      pageSize,
      sortBy,
      searchTerm:debouncedSearchTerm
    })
  );
}, [dispatch,currentPage,pageSize,sortBy,debouncedSearchTerm]);

const sortOptions = [
    {
        label: "Default",
        value: ""
    },
    {
        label: "Name (A-Z)",
        value: "nameAsc"
    },
    {
        label: "Name (Z-A)",
        value: "nameDesc"
    },
    {
        label: "Price (Low-High)",
        value: "priceAsc"
    },
    {
        label: "Price (High-Low)",
        value: "priceDesc"
    }
];

    if(loading){return <Loader />;}

   if (error) {
  return (
    <ErrorMessage
      message={error}
    />
  );
}
    return (
     <div>
        <h2>Products</h2>
        
        <SearchBox
        value={searchTerm}
        placeholder="Search product"
        onChange={changeSearchTerm}
        /> 
       
<SortDropdown
    value={sortBy}
    options={sortOptions}
    onChange={changeSortBy}
/>

<Pagination
currentPage={currentPage}
totalPages={totalPages}
onPrevious={()=>setCurrentPage(currentPage - 1)}
onNext={()=>setCurrentPage(currentPage + 1)}
/>

{
  products.length === 0 &&
  (
    <p>
      No products found.
    </p>
  )
}

        {products.map((product)=>(
            <ProductCard
            key={product.id}
            product={product}
            role={role}
            onDelete={handleDelete}
            onAddToCart={handleAddToCart}
            />
        ))
        }
     </div>
);
}

export default ProductsPage;