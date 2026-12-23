import {useEffect, useState } from 'react';

const App = () => {
  const [setup, setSetup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [isloading, setIsloading] = useState(false);
    const fetchJoke = async () => {
      setIsloading(true);
      try {
        const response = await fetch("https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart");
        const data = await response.json();
        setSetup(data.setup);
        setDelivery(data.delivery);
      } catch (error) {
        console.error("Error fetching jokes");
      } finally {
        setIsloading(false);
      }
    };

  useEffect(() => {
    fetchJoke();
    return () => {
      setSetup("");
      setDelivery("");
    };
  }, []);

  return (

    <>
    {isloading ? (
        <h1>Loading...</h1>
      ) : (
        
         <div>
           <div>{setup}</div>
          <div>{delivery}</div>
         </div>
        
      )}
      
    </>
  )
}

export default App