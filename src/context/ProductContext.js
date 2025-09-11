 import { createContext, useState, useEffect } from "react";
const ProductContext = createContext();

function ProductProvider({ children }) {
const [products, setProducts] = useState([]);
 async function getData() {
    try {
        const response = await fetch("https://dummyjson.com/recipes")
        const data = await response.json();
       
        setProducts(data.recipes)
         console.log("Display Data:",data.recipes)

    } catch(error){
        console.log("Fetched Error:", error);
    }
    
 }

 useEffect(()=>{
    getData();
 },[])

    return (
        <ProductContext.Provider value={{ products }}>
            {children}
        </ProductContext.Provider>
    )
}
export { ProductContext, ProductProvider };
