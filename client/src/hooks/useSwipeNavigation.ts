import { useSwipeable } from "react-swipeable";

interface UseSwipeNavigationProps {
  currentTab: string;
  tabs: string[];
  onTabChange: (tab: string) => void;
}

export function useSwipeNavigation({
  currentTab,
  tabs,
  onTabChange,
}: UseSwipeNavigationProps) {
  const currentIndex = tabs.findIndex((tab) => tab === currentTab);

  const handleSwipe = (direction: "left" | "right") => {
    if (direction === "left" && currentIndex < tabs.length - 1) {
      // Swipe left = next tab
      onTabChange(tabs[currentIndex + 1]);
    } else if (direction === "right" && currentIndex > 0) {
      // Swipe right = previous tab
      onTabChange(tabs[currentIndex - 1]);
    }
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => handleSwipe("left"),
    onSwipedRight: () => handleSwipe("right"),
    trackMouse: false, // Only track touch, not mouse
    preventScrollOnSwipe: false, // Allow vertical scrolling
    delta: 80, // Minimum swipe distance (px) - higher to avoid conflicts with scrolling
    trackTouch: true,
  });

  return swipeHandlers;
}
