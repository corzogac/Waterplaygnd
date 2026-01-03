import { ReactNode } from "react";
import { useSwipeable } from "react-swipeable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SwipeableTabsProps {
  value: string;
  onValueChange: (value: string) => void;
  tabs: Array<{
    value: string;
    label: string;
    icon?: ReactNode;
    content: ReactNode;
  }>;
  className?: string;
  tabListClassName?: string;
  tabTriggerClassName?: string;
}

export function SwipeableTabs({
  value,
  onValueChange,
  tabs,
  className,
  tabListClassName,
  tabTriggerClassName,
}: SwipeableTabsProps) {
  const currentIndex = tabs.findIndex((tab) => tab.value === value);

  const handleSwipe = (direction: "left" | "right") => {
    if (direction === "left" && currentIndex < tabs.length - 1) {
      // Swipe left = next tab
      onValueChange(tabs[currentIndex + 1].value);
    } else if (direction === "right" && currentIndex > 0) {
      // Swipe right = previous tab
      onValueChange(tabs[currentIndex - 1].value);
    }
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => handleSwipe("left"),
    onSwipedRight: () => handleSwipe("right"),
    trackMouse: false, // Only track touch, not mouse
    preventScrollOnSwipe: true,
    delta: 50, // Minimum swipe distance (px)
  });

  return (
    <Tabs value={value} onValueChange={onValueChange} className={className}>
      <div className="border-b border-slate-800 mb-6">
        <TabsList className={tabListClassName}>
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className={tabTriggerClassName}
            >
              {tab.icon && <span className="mr-2">{tab.icon}</span>}
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <div {...swipeHandlers}>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-0">
            {tab.content}
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
