import { ProductContext } from "../context/ProductContext";
import { useContext, useState } from "react"
import { FaArrowLeft } from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa';

function ProductList() {
    const { products } = useContext(ProductContext);
    const [index, setIndex] = useState(0);
    const itemPerPage = 3;

    const handleRightClick = () => {
        setIndex(prev => prev + 1);
    }

    const handleLeftClick = () => {
        setIndex(prev => prev - 1);
    }
    return (
        <div className="holder">
            <button className = "leftClick" onClick={handleLeftClick} disabled={index === 0}><FaArrowLeft/></button>
            {products.slice(index, index + itemPerPage).map((item) => (
                <div className='card' key={item.id}>
                    <img className='image' src={item.image} />
                    <h3 className="itemName">{item.name}</h3>
                    {/* <p>Ingredients: {item.ingredients}</p> */}
                    <p><b>Preparation Time:</b> {item.prepTimeMinutes} seconds</p>
                    <p><b>Servings:</b> {item.servings}</p>
                </div>
            ))}
            <button className = "leftClick" onClick={handleRightClick} disabled={index === products.length-1}><FaArrowRight/></button>
        </div>
    )
}
export default ProductList;