import React, { useEffect, useState } from "react";
import axios from "axios";

// Custom hook: Bitcoin fiyatını USD olarak döner
const useBitcoin = () => {
  const [price, setPrice] = useState(undefined);

  useEffect(() => {
    let isMounted = true; // bileşen unmount edilirse state güncellenmesini önlemek için
    const fetchPrice = async () => {
      try {
        const response = await axios.get(
          "https://api.coindesk.com/v1/bpi/currentprice.json"
        );
        if (isMounted) {
          setPrice(response.data.bpi.USD.rate_float);
        }
      } catch (error) {
        console.error("Bitcoin fiyatı alınamadı:", error);
      }
    };

    fetchPrice(); // ilk fetch
    const interval = setInterval(fetchPrice, 60000); // 60 saniyede bir güncelle

    return () => {
      isMounted = false; // cleanup
      clearInterval(interval);
    };
  }, []);

  return price;
};

function App() {
  const bitcoinPrice = useBitcoin();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {bitcoinPrice === undefined ? (
        <p>Loading Bitcoin price...</p>
      ) : (
        <p>Current Bitcoin Price: ${bitcoinPrice.toLocaleString()}</p>
      )}
    </div>
  );
}

export default App;
