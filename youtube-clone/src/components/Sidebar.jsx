import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 bg-yt-bg-secondary flex-col overflow-y-auto">
      <nav className="flex-1">
        <div className="px-3 py-2 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text active:font-bold"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9.802 2.748c-.557-.347-1.276-.348-1.834 0L1.901 7.049c-.557.347-.901.986-.901 1.675v8.552c0 .689.344 1.328.901 1.675l6.067 4.301c.557.347 1.276.348 1.834 0l6.067-4.301c.557-.347.901-.986.901-1.675V8.724c0-.689-.344-1.328-.901-1.675L9.802 2.748zm-1.34 14.77V6.99l5.348 3.779v9.527l-5.348-3.779z"></path>
            </svg>
            <span>Home</span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m-3.6 13.9L8 13.48V6c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v7.48L1.51 19.4c-.08.14-.13.29-.13.42C1.38 20.48 2.37 21 3.5 21c.95 0 1.84-.52 2.3-1.35l2.6-4.17 2.6 4.17c.46.83 1.35 1.35 2.3 1.35 1.13 0 2.12-.52 2.12-1.18 0-.13-.05-.28-.13-.42l-2.38-3.82M19.97 9.5L20 9V6c0-.55-.45-1-1-1h-3c-.55 0-1 .45-1 1v3.48L11.51 19.4c-.08.14-.13.29-.13.42 0 .66.99 1.18 2.12 1.18.95 0 1.84-.52 2.3-1.35l2.6-4.17 2.6 4.17c.46.83 1.35 1.35 2.3 1.35 1.13 0 2.12-.52 2.12-1.18 0-.13-.05-.28-.13-.42l-2.38-3.82 2.38-6.12z"></path>
            </svg>
            <span>Trending</span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path>
            </svg>
            <span>Subscriptions</span>
          </Link>
        </div>

        <div className="h-px bg-gray-700 my-2"></div>

        <div className="px-3 py-2 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"></path>
            </svg>
            <span>Library</span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5zm-7 0c0 .83-.67 1.5-1.5 1.5S5 11.83 5 11s.67-1.5 1.5-1.5 1.5.67 1.5 1.5zm3.5-6C6.49 5 2 9.48 2 15h2c0-4.41 3.59-8 8-8s8 3.59 8 8h2c0-5.52-4.48-10-10-10z"></path>
            </svg>
            <span>History</span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.77 11h-4.23l1.52-4.75C16.74 5.09 17.58 4 16.60 4c-.34 0-.65.16-.84.46L8.95 15H7v2h3.58c.92 0 1.66.59 1.99 1.44l1.34 4.05c.15.44.60.75 1.09.75h6.05c1.1 0 2-1.1 2-2.5V13c0-1.1-.9-2-2-2zM4 7h3v10H4z"></path>
            </svg>
            <span>Liked videos</span>
          </Link>
        </div>

        <div className="h-px bg-gray-700 my-2"></div>

        <div className="px-3 py-2">
          <h3 className="text-xs font-bold text-yt-text-secondary mb-2 px-3">
            SUBSCRIPTIONS
          </h3>
          <div className="space-y-1">
            {[
              { name: "James Gouse", initials: "JG" },
              { name: "Alan Cooper", initials: "AC" },
              { name: "Marcus Levin", initials: "ML" },
              { name: "Alexia Sears", initials: "AS" },
              { name: "Jessica Lambert", initials: "JL" },
            ].map((sub) => (
              <Link
                key={sub.initials}
                to="/"
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
              >
                <div className="w-8 h-8 rounded-full bg-yt-accent flex items-center justify-center text-xs font-bold">
                  {sub.initials}
                </div>
                <span className="text-sm">{sub.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="h-px bg-gray-700 my-2"></div>

        <div className="px-3 py-2">
          <h3 className="text-xs font-bold text-yt-text-secondary mb-2 px-3">
            MORE FROM YOUTUBE
          </h3>
          <div className="space-y-1">
            <Link
              to="/"
              className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.39 10.97c.85-1.48.5-3.39-1.1-4.38-1.6-.99-3.7-.44-4.55 1.04-.85 1.48-.5 3.39 1.1 4.38 1.6.99 3.7.44 4.55-1.04zM9.07 5.84c.93-1.61 2.88-2.27 4.6-1.66 1.72.61 2.68 2.42 2.29 4.21-.39 1.79-1.87 3.01-3.64 2.87-1.77-.14-3.13-1.67-3.13-3.55 0-.52.11-1.02.31-1.49 0 .09-.01.17-.02.25-.15.93.05 1.87.54 2.71.49.84 1.28 1.44 2.23 1.66.95.22 1.95.08 2.82-.4.87-.48 1.52-1.28 1.85-2.23.33-.95.28-1.99-.16-2.89-.44-.9-1.21-1.57-2.15-1.93.93.03 1.82.42 2.49 1.1.67.68 1.05 1.58 1.08 2.52.03.94-.27 1.85-.84 2.59l-1.49 1.73c-.75.87-1.87 1.28-3.02 1.09-1.15-.19-2.14-.95-2.66-2.03l-.06.11c-.49.9-.42 2.01.2 2.83.62.82 1.68 1.25 2.77 1.15 1.09-.1 2.05-.68 2.62-1.58l1.49-1.73c.82-.95 1.25-2.2 1.2-3.48-.05-1.28-.56-2.49-1.45-3.4-.89-.91-2.1-1.42-3.36-1.44.92-.24 1.76.03 2.48.69.72.66 1.17 1.57 1.32 2.55 0 0-1.38-1.38-3.63-1.38-2.25 0-3.46 1.11-3.46 1.11"></path>
              </svg>
              <span>YouTube Premium</span>
            </Link>
            <Link
              to="/"
              className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 6H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-11 7H8v4h2v-4zm4-4h2v2h-2V9zm4 4h-2v4h2v-4z"></path>
              </svg>
              <span>Gaming</span>
            </Link>
            <Link
              to="/"
              className="flex items-center gap-6 px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors text-yt-text"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 11a1 1 0 0 0-1 1v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7a1 1 0 0 0 0-2H4a4 4 0 0 0-4 4v14a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4v-7a1 1 0 0 0-1-1z"></path>
                <path d="M10.86 17.86a3 3 0 0 1-3-3 3 3 0 1 1 3 3z"></path>
              </svg>
              <span>Live</span>
            </Link>
          </div>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
