import Card from '@/components/card';
import Navigation from '@/components/navigation';
import NoMoreMatches from '@/components/NoMoreMatches';
import { CardData } from '@/types';
import { cardData } from '@/utils/data';
import { AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Home() {
  const [displayedCards, setDisplayedCards] = useState<CardData[]>([]);
  const [rightSwipe, setRightSwipe] = useState(0);
  const [leftSwipe, setLeftSwipe] = useState(0);
  const [isActiveCardDragging, setIsActiveCardDragging] = useState(false);

  // Initialize with ALL cards
  useEffect(() => {
    setDisplayedCards([...cardData]);
  }, []);

  const activeIndex = displayedCards.length - 1;
  const removeCard = (id: number | string, action: 'right' | 'left') => {
    setDisplayedCards((prev) => {
      // Find the swiped card (should be the last one / active)
      const swipedCard = prev[prev.length - 1];
      
      // Remove from end and add to beginning with new unique id (rotate queue)
      const remaining = prev.slice(0, -1);
      const recycledCard = {
        ...swipedCard,
        id: `${swipedCard.id}-${Date.now()}`, // New id so it's treated as new card
      };
      return [recycledCard, ...remaining];
    });
    
    if (action === 'right') {
      setRightSwipe((prev) => prev + 1);
    } else {
      setLeftSwipe((prev) => prev + 1);
    }
  };

  const stats = [
    {
      name: 'Left',
      count: leftSwipe,
    },
    {
      name: 'Right',
      count: rightSwipe,
    },
  ];

  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-clip bg-bgBlack text-textGrey pb-20">
      <>
        <AnimatePresence mode="popLayout">
          {displayedCards.map((card, index) => (
            <Card
              key={card.id}
              data={card}
              active={index === activeIndex}
              index={index}
              totalCards={displayedCards.length}
              removeCard={removeCard}
              isActiveCardDragging={isActiveCardDragging}
              onDragStateChange={index === activeIndex ? setIsActiveCardDragging : undefined}
            />
          ))}
        </AnimatePresence>
      </>
      <Navigation />
      {/* <div className="absolute bottom-6 flex space-x-8 items-center  text-slate-200">
        {stats.map((stat) => (
          <div key={stat.name} className="flex flex-col items-center space-y-3">
            <div className="w-12 h-12 flex justify-center items-center text-slate-800 rounded-full bg-slate-200">
              {stat.count}
            </div>
            <p className="font-semibold text-slate-400 text-lg">{stat.name}</p>
          </div>
        ))}
      </div> */}
    </div>
  );
}
