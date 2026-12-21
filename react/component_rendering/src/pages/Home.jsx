import Product from "../components/Product";

const Home = () => {

    function selectedProduct(productName) {
        console.log(productName);
    }
  return (
    <>
      <div>Home</div>
      <div className="flex justify-between gap-3">
        <Product selectProduct={selectedProduct} pdtName="Laptop" />
        <Product selectProduct={selectedProduct} pdtName="Mobile" />
        <Product selectProduct={selectedProduct} pdtName="TV" />
      </div>
    </>
  );
};

export default Home;