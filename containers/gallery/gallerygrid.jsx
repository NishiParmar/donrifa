import React, { useState, useEffect } from "react";
import Wrapper from "../../hoc/wrapper";

const GalleryGrid = ({ galleryImages = [], storeName, isMobileViewServer, locale }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Wrapper>
      {loading ? (
        <Wrapper>
          <div className={`gallery-grid ${isMobileViewServer ? "mobile" : "desktop"}`}>
            {[...Array(galleryImages.length || 4)].map((_, index) => (
              <div className="gallery-item" key={index}>
                <div className={`skeleton ${isMobileViewServer ? "big" : ""}`}></div>
              </div>
            ))}
          </div>
        </Wrapper>

      ) : galleryImages && galleryImages.length > 0 ? (
        <div className={`gallery-grid ${isMobileViewServer ? "mobile" : "desktop"}`}>
          {galleryImages.map((img, index) => (
            <div key={index} className="gallery-item">
              <div className="card">
                <img
                  src={img?.image || img?.mobile || img?.thumbnail}
                  alt={img?.altText || storeName}
                  className={`subimg ${isMobileViewServer ? "big" : ""}`}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{ minHeight: "335px" }}
          className="w-100 row flex-column justify-content-center align-items-center"
        >
          <p>{locale?.NoDataAvailableForGallery} {storeName}</p>
        </div>
      )}

      <style jsx>{`
        .gallery-grid {
          display: grid;
          gap: 16px;
          padding: 16px;
        }

        /* ✅ Mobile view: 1 column, large images */
        .gallery-grid.mobile {
          grid-template-columns: 1fr;
        }

        /* ✅ Desktop view: 3–4 columns */
        .gallery-grid.desktop {
          grid-template-columns: repeat(3, 1fr);
        }

        @media (min-width: 1024px) {
          .gallery-grid.desktop {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .gallery-item {
          display: flex;
          justify-content: center;
        }

        .card {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #ddd;
          background: #fff;
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
          width: 100%;
        }

        .card:hover {
          border-color: #bbb;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .subimg {
          width: 100%;
          height: 200px;
          object-fit: cover;
          transition: transform 0.5s ease-in-out;
        }

        .card:hover .subimg {
          transform: scale(1.05);
        }

        /* ✅ Large image style for mobile */
        .subimg.big {
          height: auto;
          max-height: 500px;
          object-fit: contain;
        }

        .skeleton {
          width: 100%;
          padding-top: 100%; /* square placeholder */
          background: #e6e6e6;
          animation: pulse 1.5s infinite;
          border-radius: 8px;
        }

        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.4; }
          100% { opacity: 1; }
        }
      `}</style>
    </Wrapper>
  );
};

export default GalleryGrid;
