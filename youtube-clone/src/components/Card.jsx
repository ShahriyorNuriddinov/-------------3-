import { Link } from "react-router-dom";

function Card({ id, img, title, man, views }) {
  return (
    <Link to={`/product/${id}`} className="group cursor-pointer">
      <div className="overflow-hidden rounded-lg bg-gray-800 mb-3">
        <img
          src={img}
          alt={title}
          className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="px-0">
        <h3 className="font-medium text-sm text-yt-text line-clamp-2 group-hover:text-gray-100 transition-colors">
          {title}
        </h3>
        <p className="text-xs text-yt-text-secondary mt-1.5 line-clamp-1">
          {man}
        </p>
        <p className="text-xs text-yt-text-tertiary">{views} • 2 weeks ago</p>
      </div>
    </Link>
  );
}

export default Card;
