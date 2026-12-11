import React, { useState, useEffect, useRef } from "react";
import "./media.scss";
import Strings from "../../data/strings/Strings";

const EventCarousel = ({ gallery }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const carouselRef = useRef(null);
  const total = gallery.photos.length;

  useEffect(() => {
    const node = carouselRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (total <= 1 || isPaused || !isVisible) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [total, isPaused, isVisible]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const currentPhoto = gallery.photos[currentIndex];

  return (
    <div
      ref={carouselRef}
      className="carouselBlock"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <h3 className="galleryTitle">{gallery.title}</h3>
      {gallery.subtitle && (
        <p className="gallerySubtitle">{gallery.subtitle}</p>
      )}

      <div className="carouselStage">
        {total > 1 && (
          <button
            type="button"
            className="carouselArrow leftArrow"
            onClick={prevSlide}
            aria-label="Previous photo"
          >
            &#10094;
          </button>
        )}

        <img
          src={currentPhoto.src}
          alt={currentPhoto.caption || gallery.title}
          className="carouselImage"
        />

        {total > 1 && (
          <button
            type="button"
            className="carouselArrow rightArrow"
            onClick={nextSlide}
            aria-label="Next photo"
          >
            &#10095;
          </button>
        )}
      </div>

      {currentPhoto.caption && (
        <p className="photoCaption">{currentPhoto.caption}</p>
      )}

      {total > 1 && (
        <div className="carouselDots">
          {gallery.photos.map((photo, idx) => (
            <button
              type="button"
              key={photo.index}
              className={`dot ${idx === currentIndex ? "activeDot" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`View photo ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Media = () => {
  const {
    galleriesHeader,
    galleries2Header,
    videosHeader,
    galleries,
    galleries2,
    videos,
  } = Strings.media;

  return (
    <div className="mediaContainer">
      {/* Section 1: Autocross Photo Carousels */}
      <div className="mediaCard">
        <h2 className="sectionTitle">{galleriesHeader}</h2>
        {galleries.map((gallery) => (
          <EventCarousel key={gallery.index} gallery={gallery} />
        ))}
      </div>

      {/* Section 2: In-Car & Roof-Cam Videos (No Autoplay) */}
      <div className="mediaCard">
        <h2 className="sectionTitle">{videosHeader}</h2>
        <div className="videosGrid">
          {videos.map((video) => (
            <div className="videoItem" key={video.index}>
              <div className="videoWrapper">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <h3 className="videoTitle">{video.title}</h3>
              {video.description && (
                <p className="videoDescription">{video.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Non-Autocross Action Photo Carousel */}
      {galleries2 && galleries2.length > 0 && (
        <div className="mediaCard">
          <h2 className="sectionTitle">{galleries2Header}</h2>
          {galleries2.map((gallery) => (
            <EventCarousel key={gallery.index} gallery={gallery} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Media;