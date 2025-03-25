import React, { useEffect, useRef } from "react";
import "./customerreview.css";
import { MdOutlineStarPurple500 } from "react-icons/md";

const customerReviews = [
  { id: 1, name: "Ramesh K", review: "Great quality fish, fresh and well-packed! Arrived on time and was still cold, ensuring top freshness.", rating: 5 },
  { id: 2, name: "Mahesh G", review: "Loved the variety and timely delivery. The seafood was fresh, and the portions were generous.", rating: 4 },
  { id: 3, name: "Raju K", review: "Best seafood store! Highly recommended. The lobster was incredibly tasty.", rating: 5 },
  { id: 4, name: "Sravani T", review: "Good quality but packaging could be better. The fish was fresh, but the ice packs melted.", rating: 3 },
  { id: 5, name: "Madhavi R", review: "Fresh seafood at reasonable prices. Will order again!", rating: 5 },
];

export const CustomerReviews = () => {
  const scrollContainer = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    const startScrolling = () => {
      intervalRef.current = setInterval(() => {
        if (scrollContainer.current) {
          scrollContainer.current.scrollLeft += 2;
          if (scrollContainer.current.scrollLeft >= scrollContainer.current.scrollWidth - scrollContainer.current.clientWidth) {
            scrollContainer.current.scrollLeft = 0;
          }
        }
      }, 20);
    };

    const stopScrolling = () => clearInterval(intervalRef.current);

    startScrolling(); // Start scrolling when component mounts

    // Add event listeners for hover
    const container = scrollContainer.current;
    container.addEventListener("mouseenter", stopScrolling);
    container.addEventListener("mouseleave", startScrolling);

    return () => {
      stopScrolling(); // Cleanup interval on unmount
      container.removeEventListener("mouseenter", stopScrolling);
      container.removeEventListener("mouseleave", startScrolling);
    };
  }, []);

  return (
    <div className="reviews-container">
      <h2>Customer Reviews</h2>
      <div className="reviews-list" ref={scrollContainer}>
        {customerReviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="reviews-name-stars-container">
            <h4 className="review-name">{review.name}</h4>
            <div className="review-container">
              {Array.from({ length: review.rating }).map((_, index) => (
                <MdOutlineStarPurple500 key={index} className="star-disc-effect stars" />
              ))}
              <p className="review-rating stars">{review.rating}</p>
            </div>
            </div>
            <p className="review-content">"{review.review}"</p>
            
          </div>
        ))}
      </div>
    </div>
  );
};
