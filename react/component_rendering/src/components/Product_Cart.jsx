import Image1 from "../assets/Crocks.jpeg";
import Image2 from "../assets/Shoes.png";
import Image3 from "../assets/Slippers.jpeg";

 function AddtoCart() {
        props.selectProduct(props.pdtName);
        props.selectProduct(props.pdtName);
    }

const Product_Cart = () => {
  return (
    <>
      <div>Product_Cart</div>
      <div className="flex justify-between gap-3">
        <div className="bg-gray-200 p-2">
            <img src={Image1} alt="Product 1" />
            <p className="bg-gray-200 p-3">action</p>
            <p className="bg-black-200 p-3">₹125</p>
            <button
         className="border px-5 py-3 bg-blue-400 hover:bg-blue-700 text-white rounded"
         onClick={AddtoCart} 
        >
            Add to Cart
        </button>
        </div>
        <div className="bg-gray-200 p-2">
            <img src={Image2} alt="Product 2" />
            <p className="bg-gray-200 p-3">action</p>
            <p className="bg-black-200 p-3">₹150</p>
            <button
         className="border px-5 py-3 bg-blue-400 hover:bg-blue-700 text-white rounded"
         onClick={AddtoCart} 
        >
            Add to Cart
        </button>
        </div>
        <div className="bg-gray-200 p-2">
            <img src={Image3} alt="Product 3" />
            <p className="bg-gray-200 p-3">action</p>
            <p className="bg-black-200 p-3">₹100</p>
            <button
         className="border px-5 py-3 bg-blue-400 hover:bg-blue-700 text-white rounded"
         onClick={AddtoCart} 
        >
            Add to Cart
        </button>
        </div>
        
      </div>
    </>
  )
}

export default Product_Cart