import { useState } from "react";
import { KitchenLayoutsGrid } from './KitchenLayoutsGrid';
import { KitchenLayoutDetail } from './KitchenLayoutDetail';

export function KitchenLayoutsMain() {
  const [currentView, setCurrentView] = useState('grid'); // 'grid' or 'detail'
  const [selectedLayout, setSelectedLayout] = useState(null);

  console.log('KitchenLayoutsMain - currentView:', currentView);
  console.log('KitchenLayoutsMain - selectedLayout:', selectedLayout);

  const handleLayoutSelect = (layout) => {
    console.log('handleLayoutSelect called with:', layout);
    setSelectedLayout(layout);
    setCurrentView('detail');
  };

  const handleBackToGrid = () => {
    console.log('handleBackToGrid called');
    setCurrentView('grid');
    setSelectedLayout(null);
  };

  return (
    <div>
      {currentView === 'grid' && (
        <KitchenLayoutsGrid onLayoutSelect={handleLayoutSelect} />
      )}
      
      {currentView === 'detail' && selectedLayout && (
        <KitchenLayoutDetail 
          selectedLayout={selectedLayout} 
          onBack={handleBackToGrid} 
        />
      )}
    </div>
  );
}