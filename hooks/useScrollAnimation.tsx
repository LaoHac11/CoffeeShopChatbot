import React, { useEffect, useRef, useState } from 'react';

/**
 * Custom hook to trigger animations when an element scrolls into view.
 * Uses the IntersectionObserver API.
 * @param {IntersectionObserverInit} options - Optional configuration for the IntersectionObserver.
 * @returns {{ ref: React.RefObject<any>, isVisible: boolean }} - A ref to attach to the element and a boolean indicating visibility.
 */
export const useScrollAnimation = (options?: IntersectionObserverInit) => {
  const ref = useRef<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        ...options,
      }
    );

    const currentElement = ref.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [options]);

  return { ref, isVisible };
};
