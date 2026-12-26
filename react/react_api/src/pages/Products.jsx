import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");

      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : products.length >= 0 ? (
        <div className="w-full h-[90vh] grid grid-cols-3 gap-5">
          {products.map((item, idx) => (
            <div key={idx} className="border rounded shadow p-3">
              {item.title}
              <img src={item.image} alt={item.title} className="w-full h-40 object-contain" />
             < h4 className="text-green-500 font-bold text-lg">${item.price.toFixed(2)}</h4>
             < button className="bg-green-500 px-3 py-1 rounded text-white mt-2"> + Add to Cart</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <TfiFaceSad className=" text-red-500 text-6xl" />
            {"No item Found"}
          </div>
        </div>
      )}
    </>
  );
};

export default Products;