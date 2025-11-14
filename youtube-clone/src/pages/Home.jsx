import { useState, useEffect } from "react";
import Card from "../components/Card";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://6905b069ee3d0d14c13361c0.mockapi.io/productsss")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center w-[100%]">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex-1 bg-yt-bg p-6 md:p-8 overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              id={product.id}
              img={product.img}
              title={product.title}
              man={product.man}
              views={product.views}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
