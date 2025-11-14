import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://6905b069ee3d0d14c13361c0.mockapi.io/productsss/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setTimeout(() => {
          setLoading(false);
        }, 2000);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex  items-center justify-center w-[100%]">
        loading....
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex items-center justify-center h-screen text-yt-text">
        Video not found
      </div>
    );
  }

  return (
    <div className="flex-1 bg-yt-bg overflow-y-auto">
      <div className="w-full bg-yt-bg">
        <div
          className="relative w-full bg-black/80"
          style={{ aspectRatio: "16 / 9" }}
        >
          <img
            src={product.img}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center hover:bg-black/40 transition-colors cursor-pointer">
            <svg
              width="100"
              height="100"
              viewBox="0 0 24 24"
              fill="#fff"
              className="opacity-90 drop-shadow-lg"
            >
              <path d="M5 3l14 9-14 9V3z"></path>
            </svg>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-yt-text mb-4">
            {product.title}
          </h1>

          <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-800">
            <span className="text-sm text-yt-text-secondary font-medium">
              {product.views} views
            </span>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-2 rounded-full hover:bg-gray-800 transition-colors text-yt-text-secondary hover:text-yt-text font-medium text-sm">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <span>123K</span>
              </button>
              <button className="flex items-center gap-2 px-5 py-2 rounded-full hover:bg-gray-800 transition-colors text-yt-text-secondary hover:text-yt-text font-medium text-sm">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17 2H5c-1.1 0-2 .9-2 2v18l7-3 7 3V4c0-1.1-.9-2-2-2z"></path>
                </svg>
                <span>Save</span>
              </button>
              <button className="flex items-center gap-2 px-5 py-2 rounded-full hover:bg-gray-800 transition-colors text-yt-text-secondary hover:text-yt-text font-medium text-sm">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M15 5H9c-.55 0-1 .45-1 1s.45 1 1 1h6c.55 0 1-.45 1-1s-.45-1-1-1zm4.98 4.5c-.42-.84-1.48-1.5-2.48-1.5H12V5c0-1.66-1.34-3-3-3s-3 1.34-3 3v3H5.5c-1 0-2.06.66-2.48 1.5-.4.81-.38 1.77.05 2.54l2.91 5.26C3.54 17.5 4.08 19 5.5 19h13c1.42 0 1.96-1.5 2.42-2.7l2.91-5.26c.43-.77.45-1.73.05-2.54zM12 17c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"></path>
                </svg>
                <span>Share</span>
              </button>
            </div>
          </div>

          <div className="mb-8 pb-8 border-b border-gray-800">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-yt-accent flex items-center justify-center text-lg font-bold text-yt-bg">
                  {product.man.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="text-yt-text font-semibold text-base">
                    {product.man}
                  </div>
                  <div className="text-sm text-yt-text-secondary">
                    1.2M subscribers
                  </div>
                </div>
              </div>
              <button className="px-8 py-3 bg-yt-accent text-yt-bg rounded-full font-semibold text-sm hover:bg-blue-600 transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-yt-text text-sm leading-relaxed">
              {product.title}
            </p>
            <button className="text-yt-accent text-sm font-semibold mt-2 hover:text-blue-400">
              Show more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
