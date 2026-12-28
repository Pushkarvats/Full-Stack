import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../config/AxiosConfig";

const ProductDetails = () => {
  const productId = useParams().id;

  const [product, setProduct] = useState({});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProductDetails = async (productId) => {
    try {
      const res = await api.get(`/products/${productId}`);
      setProduct(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails(productId);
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
      ) : (
        <div>
            <div className="w-full h-[90vh]  border flex justify-center items-center">
              <div>
                <img src={product.image} alt={product.title} />
              </div>
                <div className="flex flex-col  gap-5">
                  <h1>{product.title}</h1>
                  <p>{product.description}</p>
                  <p>Price: ${product.price.toFixed(2)}</p>
                </div>
            </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;