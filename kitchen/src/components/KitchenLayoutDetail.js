import { useState, useEffect } from "react";
import { Check, ShoppingCart, X, Palette, Play, RotateCw, ZoomIn, ZoomOut } from "lucide-react";
import { kitchenLayouts } from '../data/kitchenLayoutsData';
import { appliances } from '../data/appliances';
import { layoutPointers } from '../data/layoutPointers';
import { brands } from '../data/brands';
import { priceRanges } from '../data/priceRanges';

export function KitchenLayoutDetail({ selectedLayout, onBack }) {
  const [selectedBrand, setSelectedBrand] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState([]);
  const [selectedAvailability, setSelectedAvailability] = useState([]);
  const [isAppliancesPopupOpen, setIsAppliancesPopupOpen] = useState(false);
  const [selectedAppliances, setSelectedAppliances] = useState([]);
  const [activePointer, setActivePointer] = useState(null);
  const [pointerAppliances, setPointerAppliances] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [filteredAppliances, setFilteredAppliances] = useState([]);
  const [compareItems, setCompareItems] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  // New state for 3D View
  const [is3DViewOpen, setIs3DViewOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // New state for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [appliancesPerPage] = useState(15);
  const [currentAppliances, setCurrentAppliances] = useState([]);

  // Filter appliances based on selected filters
  useEffect(() => {
    let filtered = [...appliances];

    if (selectedBrand.length > 0) {
      filtered = filtered.filter(appliance => 
        selectedBrand.includes(appliance.brand)
      );
    }

    if (selectedPrice.length > 0) {
      filtered = filtered.filter(appliance => {
        const priceValue = appliance.priceValue;
        return selectedPrice.some(priceId => {
          const range = priceRanges.find(p => p.id === priceId);
          if (!range) return false;
          return priceValue >= range.min && priceValue <= range.max;
        });
      });
    }

    if (selectedAvailability.length > 0) {
      filtered = filtered.filter(appliance => 
        selectedAvailability.includes(appliance.availability)
      );
    }

    setFilteredAppliances(filtered);
    const indexOfLastAppliance = currentPage * appliancesPerPage;
    const indexOfFirstAppliance = indexOfLastAppliance - appliancesPerPage;
    setCurrentAppliances(filtered.slice(indexOfFirstAppliance, indexOfLastAppliance));
  }, [selectedBrand, selectedPrice, selectedAvailability, currentPage]);

  // Initialize filtered appliances and pagination
  useEffect(() => {
    setFilteredAppliances(appliances);
    const indexOfLastAppliance = currentPage * appliancesPerPage;
    const indexOfFirstAppliance = indexOfLastAppliance - appliancesPerPage;
    setCurrentAppliances(appliances.slice(indexOfFirstAppliance, indexOfLastAppliance));
  }, []);

  const selectedKitchen = kitchenLayouts.find(layout => layout.id === selectedLayout.id);
  const currentPointers = layoutPointers[selectedLayout.id] || [];

  // Calculate total pages for pagination
  const totalPages = Math.ceil(filteredAppliances.length / appliancesPerPage);

  // 3D View functions
  const open3DView = () => {
    setIs3DViewOpen(true);
    setIsPlaying(true);
  };

  const close3DView = () => {
    setIs3DViewOpen(false);
    setIsPlaying(false);
    setZoomLevel(1);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 2));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
  };

  const resetView = () => {
    setZoomLevel(1);
  };

  const clearAllFilters = () => {
    setSelectedBrand([]);
    setSelectedPrice([]);
    setSelectedAvailability([]);
    setCurrentPage(1);
  };

  const openAppliancesPopup = (page = 1) => {
    setCurrentPage(page);
    setIsAppliancesPopupOpen(true);
  };

  const closeAppliancesPopup = () => {
    setIsAppliancesPopupOpen(false);
  };

  // Pagination functions
  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const toggleApplianceSelection = (applianceId) => {
    setSelectedAppliances(prev => 
      prev.includes(applianceId)
        ? prev.filter(id => id !== applianceId)
        : [...prev, applianceId]
    );
  };

  const clearAppliancesSelection = () => {
    setSelectedAppliances([]);
  };

  const handlePointerClick = (pointer) => {
    setActivePointer(pointer);
    const relevantApps = appliances.filter(appliance => 
      pointer.relevantAppliances.includes(appliance.id)
    );
    setPointerAppliances(relevantApps);
  };

  const closePointerModal = () => {
    setActivePointer(null);
    setPointerAppliances([]);
  };

  // Add single appliance to cart
  const addSingleToCart = (applianceId) => {
    const appliance = appliances.find(app => app.id === applianceId);
    if (!appliance) return;

    const newCartItem = {
      id: appliance.id,
      name: appliance.name,
      price: appliance.price,
      image: appliance.images[0],
      quantity: 1
    };

    setCartItems(prevItems => {
      const existingItemsMap = new Map(prevItems.map(item => [item.id, item]));
      
      if (existingItemsMap.has(newCartItem.id)) {
        const existingItem = existingItemsMap.get(newCartItem.id);
        existingItemsMap.set(newCartItem.id, {
          ...existingItem,
          quantity: existingItem.quantity + 1
        });
      } else {
        existingItemsMap.set(newCartItem.id, newCartItem);
      }
      
      return Array.from(existingItemsMap.values());
    });

    setNotificationMessage(`${appliance.name} added to cart!`);
    setShowCartNotification(true);
    setTimeout(() => setShowCartNotification(false), 3000);
  };

  // Buy Now function - adds to cart and opens cart modal
  const buyNow = (applianceId) => {
    addSingleToCart(applianceId);
    setTimeout(() => {
      setShowCartModal(true);
    }, 500);
  };

  // Add multiple selected appliances to cart
  const addToCart = () => {
    if (selectedAppliances.length === 0) {
      alert("Please select at least one appliance before adding to cart.");
      return;
    }

    const newCartItems = selectedAppliances.map(applianceId => {
      const appliance = appliances.find(app => app.id === applianceId);
      return {
        id: appliance.id,
        name: appliance.name,
        price: appliance.price,
        image: appliance.images[0],
        quantity: 1
      };
    });

    setCartItems(prevItems => {
      const existingItemsMap = new Map(prevItems.map(item => [item.id, item]));
      newCartItems.forEach(newItem => {
        if (existingItemsMap.has(newItem.id)) {
          const existingItem = existingItemsMap.get(newItem.id);
          existingItemsMap.set(newItem.id, {
            ...existingItem,
            quantity: existingItem.quantity + 1
          });
        } else {
          existingItemsMap.set(newItem.id, newItem);
        }
      });
      return Array.from(existingItemsMap.values());
    });

    setNotificationMessage(`${selectedAppliances.length} items added to cart!`);
    setShowCartNotification(true);
    setTimeout(() => setShowCartNotification(false), 3000);
  };

  const viewCart = () => {
    setShowCartModal(true);
  };

  const closeCartModal = () => {
    setShowCartModal(false);
  };

  const removeFromCart = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^0-9]/g, ''));
      return total + (price * item.quantity);
    }, 0);
  };

  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const toggleCompareItem = (applianceId) => {
    setCompareItems(prev => {
      if (prev.includes(applianceId)) {
        return prev.filter(id => id !== applianceId);
      } else if (prev.length < 4) {
        return [...prev, applianceId];
      } else {
        alert("You can compare up to 4 items at a time");
        return prev;
      }
    });
  };

  const openCompareModal = () => {
    if (compareItems.length < 2) {
      alert("Please select at least 2 items to compare");
      return;
    }
    setShowCompareModal(true);
  };

  const closeCompareModal = () => {
    setShowCompareModal(false);
  };

  // 3D View Modal Component
  const ThreeDViewModal = () => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl w-full max-w-6xl h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-3 h-8 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">
                  3D Kitchen View
                </h3>
                <p className="text-gray-500">Interactive 3D visualization of your {selectedKitchen.name}</p>
              </div>
            </div>
            <button
              onClick={close3DView}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
            >
              <X size={24} />
            </button>
          </div>

          {/* Video Player */}
          <div className="flex-1 relative bg-black rounded-lg overflow-hidden m-6">
            <div 
              className="w-full h-full flex items-center justify-center transition-transform duration-300"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              <video
                src={selectedKitchen.video3D || "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-interior-3d-animation-43383-large.mp4"}
                className="w-full h-full object-contain"
                autoPlay={isPlaying}
                muted
                loop
                controls={false}
              />
              
              {/* Play/Pause Overlay */}
              {!isPlaying && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-300"
                >
                  <div className="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-300 transform hover:scale-110">
                    <Play size={32} className="text-gray-900 ml-1" />
                  </div>
                </button>
              )}
            </div>

            {/* Controls Overlay */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-black bg-opacity-70 rounded-2xl px-6 py-3">
              <button
                onClick={togglePlay}
                className="text-white hover:text-gray-300 transition-colors p-2"
              >
                {isPlaying ? (
                  <div className="w-8 h-8 flex items-center justify-center">
                    <div className="w-3 h-6 border-l-2 border-r-2 border-white"></div>
                  </div>
                ) : (
                  <Play size={20} className="ml-0.5" />
                )}
              </button>
              
              <button
                onClick={handleZoomOut}
                className="text-white hover:text-gray-300 transition-colors p-2"
                disabled={zoomLevel <= 0.5}
              >
                <ZoomOut size={20} />
              </button>
              
              <button
                onClick={resetView}
                className="text-white hover:text-gray-300 transition-colors p-2"
              >
                <RotateCw size={20} />
              </button>
              
              <button
                onClick={handleZoomIn}
                className="text-white hover:text-gray-300 transition-colors p-2"
                disabled={zoomLevel >= 2}
              >
                <ZoomIn size={20} />
              </button>
              
              <div className="text-white text-sm font-medium min-w-16 text-center">
                {Math.round(zoomLevel * 100)}%
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-3xl">
            <div className="flex justify-between items-center">
              <div className="text-gray-600">
                <p className="font-medium">Navigation Tips:</p>
                <p className="text-sm">Use zoom controls to explore details • Video automatically loops</p>
              </div>
              <button
                onClick={close3DView}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Close 3D View
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Compare Modal Component (existing code)
  const CompareModal = () => {
     const compareData = compareItems.map(id => appliances.find(app => app.id === id));
    
    const comparisonFields = [
      { key: 'price', label: 'Price', type: 'price' },
      { key: 'brand', label: 'Brand', type: 'text' },
      { key: 'capacity', label: 'Capacity', type: 'text' },
      { key: 'energyRating', label: 'Energy Rating', type: 'rating' },
      { key: 'warranty', label: 'Warranty', type: 'text' },
      { key: 'dimensions', label: 'Dimensions', type: 'text' },
      { key: 'weight', label: 'Weight', type: 'text' },
      { key: 'color', label: 'Color', type: 'text' },
      { key: 'features', label: 'Key Features', type: 'list' }
    ];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900">Compare Appliances</h3>
            <button
              onClick={closeCompareModal}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6 overflow-auto">
            <div className="grid gap-6" style={{ gridTemplateColumns: `200px repeat(${compareData.length}, 1fr)` }}>
              {/* Header Row */}
              <div className="sticky left-0 bg-white z-10"></div>
              {compareData.map((appliance, index) => (
                <div key={appliance.id} className="text-center">
                  <img
                    src={appliance.images[0]}
                    alt={appliance.name}
                    className="w-32 h-32 object-cover mx-auto mb-4 rounded-lg"
                  />
                  <h4 className="font-semibold text-gray-900 mb-2">{appliance.name}</h4>
                  <button
                    onClick={() => toggleCompareItem(appliance.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}

              {/* Comparison Rows */}
              {comparisonFields.map((field) => (
                <>
                  <div className="sticky left-0 bg-gray-50 p-4 font-semibold text-gray-900 border-t border-gray-200">
                    {field.label}
                  </div>
                  {compareData.map((appliance) => (
                    <div className="p-4 border-t border-gray-200">
                      {field.type === 'price' && (
                        <span className="text-green-600 font-bold">{appliance.price}</span>
                      )}
                      {field.type === 'rating' && (
                        <div className="flex items-center justify-center">
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                            {appliance[field.key]}
                          </span>
                        </div>
                      )}
                      {field.type === 'list' && (
                        <ul className="text-sm text-gray-600 space-y-1">
                          {appliance[field.key].slice(0, 3).map((feature, idx) => (
                            <li key={idx}>• {feature}</li>
                          ))}
                        </ul>
                      )}
                      {field.type === 'text' && (
                        <span className="text-gray-700">{appliance[field.key]}</span>
                      )}
                    </div>
                  ))}
                </>
              ))}
            </div>
          </div>
          
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">
                Comparing {compareData.length} items
              </span>
              <div className="flex gap-3">
                <button
                  onClick={() => setCompareItems([])}
                  className="border-2 border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={closeCompareModal}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Appliances Popup Component
  const AppliancesPopup = () => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl w-full max-w-6xl h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-3 h-8 bg-gradient-to-b from-green-500 to-blue-600 rounded-full"></div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900">
                  Select Appliances
                </h3>
                <p className="text-gray-500">Choose your preferred kitchen appliances ({selectedAppliances.length} selected)</p>
              </div>
            </div>
            <button
              onClick={closeAppliancesPopup}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
            >
              <X size={24} />
            </button>
          </div>

          {/* Appliances Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appliances.map((appliance) => (
                <div
                  key={appliance.id}
                  className={`group relative rounded-2xl overflow-hidden border-3 transition-all duration-300 ${
                    selectedAppliances.includes(appliance.id)
                      ? 'border-green-500 ring-4 ring-green-200 shadow-2xl'
                      : 'border-gray-200 hover:border-green-400 shadow-lg'
                  }`}
                >
                  <div className="aspect-[4/3] relative">
                    <div className="w-full h-full relative overflow-hidden">
                      <img
                        src={appliance.images[0]}
                        alt={appliance.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white font-bold text-lg">
                          {appliance.name}
                        </h3>
                        {selectedAppliances.includes(appliance.id) && (
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                            <Check size={18} className="text-white" />
                          </div>
                        )}
                      </div>
                      <p className="text-gray-200 text-sm leading-tight">
                        {appliance.description}
                      </p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => toggleApplianceSelection(appliance.id)}
                    className={`w-full py-3 font-semibold transition-all duration-300 ${
                      selectedAppliances.includes(appliance.id)
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {selectedAppliances.includes(appliance.id) ? 'Selected' : 'Select'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-3xl">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-gray-600 font-medium">
                  Selected: <span className="text-green-600 font-bold">{selectedAppliances.length} appliances</span>
                </p>
                {selectedAppliances.length > 0 && (
                  <button
                    onClick={clearAppliancesSelection}
                    className="text-red-600 hover:text-red-700 text-sm font-medium mt-1"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={closeAppliancesPopup}
                  className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={closeAppliancesPopup}
                  className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Confirm Selection
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };


  if (!selectedKitchen) return null;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back to Layouts
            </button>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900">{selectedKitchen.name}</h1>
              <p className="text-gray-600">{selectedKitchen.dimensions}</p>
            </div>
            <div className="flex items-center gap-3">
              {/* 3D View Button */}
              <button
                onClick={open3DView}
                className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Play size={18} />
                3D View
              </button>

              {compareItems.length > 0 && (
                <button
                  onClick={openCompareModal}
                  className="relative flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                >
                  <span>Compare ({compareItems.length})</span>
                </button>
              )}
              <button
                onClick={viewCart}
                className="relative flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ShoppingCart size={20} />
                Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3D View Modal */}
      {is3DViewOpen && <ThreeDViewModal />}

     {/* Cart Notification */}
      {showCartNotification && (
        <div className="fixed top-20 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          <div className="flex items-center gap-2">
            <Check size={20} />
            <span>{notificationMessage}</span>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {showCartModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">Your Shopping Cart</h3>
              <button
                onClick={closeCartModal}
                className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                  <p className="text-gray-400">Add some appliances to get started!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{item.name}</h4>
                        <p className="text-green-600 font-bold">{item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 p-2 transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-green-600">
                    ₹{formatPrice(calculateTotal())}
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={closeCartModal}
                    className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Continue Shopping
                  </button>
                  <button
                    onClick={() => {
                      alert('Proceeding to checkout!');
                      closeCartModal();
                    }}
                    className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {showCompareModal && <CompareModal />}

      {/* Main Content */}
      <div className="container mx-auto px-1  py-8">
        {/* Large Main Image Section with Dynamic Pointers */}
        <div className="mb-12 ">
          <div className="relative overflow-hidden shadow-2xl border border-gray-200 rounded-xl">
            <img
              src={selectedKitchen.image}
              alt={selectedKitchen.name}
              className="w-full h-screen object-cover"
            />
            
            {/* Interactive Pointers */}
            {currentPointers.map((pointer) => (
              <button
                key={pointer.id}
                onClick={() => handlePointerClick(pointer)}
                className="absolute w-8 h-8 bg-blue-600 border-2 border-white rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg transform hover:scale-110 transition-all duration-300 animate-pulse"
                style={{
                  top: pointer.top,
                  left: pointer.left,
                }}
              >
                {pointer.id}
              </button>
            ))}
          </div>
        </div>

        {/* Pointer Modal */}
        {activePointer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{activePointer.title}</h3>
                  <p className="text-gray-600">{activePointer.description}</p>
                </div>
                <button
                  onClick={closePointerModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Recommended Appliances</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pointerAppliances.map((appliance) => (
                    <div
                      key={appliance.id}
                      className={`group relative rounded-xl overflow-hidden border-2 transition-all duration-300 hover:shadow-lg ${
                        selectedAppliances.includes(appliance.id)
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <div className="aspect-square relative bg-gray-100">
                        <img
                          src={appliance.images[0]}
                          alt={appliance.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute top-2 right-2 flex flex-col gap-1">
                          {selectedAppliances.includes(appliance.id) && (
                            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                              <Check size={14} className="text-white" />
                            </div>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCompareItem(appliance.id);
                            }}
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              compareItems.includes(appliance.id)
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-orange-500 hover:text-white'
                            }`}
                          >
                            VS
                          </button>
                        </div>
                      </div>
                      
                      <div className="p-3">
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">
                          {appliance.name}
                        </h4>
                        <p className="text-gray-600 text-xs mb-2 line-clamp-2">
                          {appliance.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-green-600 font-bold text-sm">
                            {appliance.price}
                          </span>
                          <button
                            onClick={() => toggleApplianceSelection(appliance.id)}
                            className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${
                              selectedAppliances.includes(appliance.id)
                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                            }`}
                          >
                            {selectedAppliances.includes(appliance.id) ? 'Selected' : 'Select'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-2 border-t border-gray-200 bg-gray-50">
                <button
                  onClick={closePointerModal}
                  className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Customization Section with Filter and Appliances Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 sticky top-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  Filter Appliances
                </h3>
                {(selectedBrand.length > 0 || selectedPrice.length > 0 || selectedAvailability.length > 0) && (
                  <button
                    onClick={clearAllFilters}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Brand Selection */}
              <div className="mb-2">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Preferred Brands
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto   p-3">
                  {brands.map((brand) => (
                    <label key={brand.id} className="flex items-center gap-4 p-0.5 hover:bg-gray-50 rounded cursor-pointer transition-colors">
                      <input
                        type="checkbox"
                        value={brand.id}
                        checked={selectedBrand.includes(brand.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedBrand(prev => [...prev, brand.id]);
                          } else {
                            setSelectedBrand(prev => prev.filter(id => id !== brand.id));
                          }
                        }}
                        className="w-3 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded "
                      />
                      <span className="text-sm text-gray-700">{brand.name}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Price Range Selection */}
              <div className="mb-2">
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Price Range
                </label>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range.id} className="flex items-center gap-4 p-0.5 hover:bg-gray-50 rounded cursor-pointer transition-colors">
                      <input
                        type="checkbox"
                        value={range.id}
                        checked={selectedPrice.includes(range.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedPrice(prev => [...prev, range.id]);
                          } else {
                            setSelectedPrice(prev => prev.filter(id => id !== range.id));
                          }
                        }}
                        className="w-3 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded "
                      />
                      <span className="text-sm text-gray-700">{range.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Availability Section */}
              <div className="mt-4">
                <label className="block text-sm font-semibold text-gray-900 mb-4">
                  Availability
                </label>
                <div className="space-y-1">
                  <label className="flex items-center gap-3 p-0.5 hover:bg-gray-50 rounded cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      value="in-stock"
                      checked={selectedAvailability.includes('in-stock')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedAvailability(prev => [...prev, 'in-stock']);
                        } else {
                          setSelectedAvailability(prev => prev.filter(status => status !== 'in-stock'));
                        }
                      }}
                      className="w-3 h-4 text-green-600 bg-gray-100 border-gray-300 rounded "
                    />
                    <span className="text-sm text-gray-700 flex items-center gap-0.5">
                      <div className="w-2 h-2 "></div>
                      In Stock
                    </span>
                  </label>
                  <label className="flex items-center gap-3 p-0.5 hover:bg-gray-50 rounded cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      value="out-of-stock"
                      checked={selectedAvailability.includes('out-of-stock')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedAvailability(prev => [...prev, 'out-of-stock']);
                        } else {
                          setSelectedAvailability(prev => prev.filter(status => status !== 'out-of-stock'));
                        }
                      }}
                      className="w-3 h-4 text-red-600 bg-gray-100 border-gray-300 rounded "
                    />
                    <span className="text-sm text-gray-700 flex items-center gap-0.5">
                      <div className="w-2 h-2 "></div>
                      Out of Stock
                    </span>
                  </label>
                </div>
              </div>

              {/* Filter Status */}
              {(selectedBrand.length > 0 || selectedPrice.length > 0 || selectedAvailability.length > 0) && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800 font-medium mb-2">
                    Active Filters:
                  </p>
                  <div className="space-y-2">
                    {selectedBrand.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        <span className="text-xs text-blue-700 font-medium">Brands:</span>
                        {selectedBrand.map(brandId => {
                          const brand = brands.find(b => b.id === brandId);
                          return brand ? (
                            <span key={brandId} className="bg-blue-100 px-2 py-1 rounded text-xs text-blue-700">
                              {brand.name}
                            </span>
                          ) : null;
                        })}
                      </div>
                    )}
                    {selectedPrice.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        <span className="text-xs text-blue-700 font-medium">Price:</span>
                        {selectedPrice.map(priceId => {
                          const priceRange = priceRanges.find(p => p.id === priceId);
                          return priceRange ? (
                            <span key={priceId} className="bg-blue-100 px-2 py-1 rounded text-xs text-blue-700">
                              {priceRange.name}
                            </span>
                          ) : null;
                        })}
                      </div>
                    )}
                    {selectedAvailability.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        <span className="text-xs text-blue-700 font-medium">Availability:</span>
                        {selectedAvailability.map(status => (
                          <span key={status} className="bg-blue-100 px-2 py-1 rounded text-xs text-blue-700">
                            {status === 'in-stock' ? 'In Stock' : 'Out of Stock'}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-blue-600 mt-2">
                    Showing {filteredAppliances.length} of {appliances.length} appliances
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Appliances Grid */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <div className="rounded-full flex items-center justify-center">
                    <Palette size={16} className="text-white" />
                  </div>
                  Recommended Appliances
                  {filteredAppliances.length < appliances.length && (
                    <span className="text-sm font-normal text-gray-500 ml-2">
                      (Filtered: {filteredAppliances.length} of {appliances.length})
                    </span>
                  )}
                </h3>
              </div>
              
              {/* Appliances Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredAppliances.length > 0 ? (
                  filteredAppliances.map((appliance) => (
                    <div
                      key={appliance.id}
                      className={`group relative rounded-xl overflow-hidden border-2 transition-all duration-300 hover:shadow-lg ${
                        selectedAppliances.includes(appliance.id)
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-blue-300'
                      } ${
                        compareItems.includes(appliance.id)
                          ? 'ring-2 ring-orange-500'
                          : ''
                      }`}
                    >
                      <div className="aspect-square relative bg-gray-100">
                        <img
                          src={appliance.images[0]}
                          alt={appliance.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute top-2 right-2 flex flex-col gap-1">
                          {selectedAppliances.includes(appliance.id) && (
                            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                              <Check size={14} className="text-white" />
                            </div>
                          )}
                          <button
                            onClick={() => toggleCompareItem(appliance.id)}
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              compareItems.includes(appliance.id)
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-orange-500 hover:text-white'
                            }`}
                          >
                            VS
                          </button>
                        </div>
                      </div>
                      
                      <div className="p-3">
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">
                          {appliance.name}
                        </h4>
                        <p className="text-gray-600 text-xs mb-2 line-clamp-2">
                          {appliance.description}
                        </p>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-green-600 font-bold text-sm">
                            {appliance.price}
                          </span>
                          <button
                            onClick={() => toggleApplianceSelection(appliance.id)}
                            className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${
                              selectedAppliances.includes(appliance.id)
                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                            }`}
                          >
                            {selectedAppliances.includes(appliance.id) ? 'Selected' : 'Select'}
                          </button>
                        </div>
                        
                        {/* NEW: Buy Now and Add to Cart Buttons */}
                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={() => buyNow(appliance.id)}
                            className="flex-1 bg-green-600 text-white text-xs py-2 rounded-lg font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-1"
                          >
                            <ShoppingCart size={12} />
                            Buy Now
                          </button>
                          <button
                            onClick={() => addSingleToCart(appliance.id)}
                            className="flex-1 bg-blue-600 text-white text-xs py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
                          >
                            <ShoppingCart size={12} />
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-3 text-center py-8">
                    <p className="text-gray-500 text-lg">No appliances match your filters</p>
                    <button
                      onClick={clearAllFilters}
                      className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>

              {/* View All Appliances Button and Cart Button */}
              <div className="mt-6 flex justify-between items-center">
                <div className="flex gap-2">
                  <button
                    onClick={openAppliancesPopup}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl font-semibold border border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    <span>1</span>
                  </button>
                  <button
                    onClick={openAppliancesPopup}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl font-semibold border border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    <span>2</span>
                  </button>
                  <button
                    onClick={openAppliancesPopup}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl font-semibold border border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    <span>3</span>
                  </button>
                </div>
                
                {/* Add to Cart Button */}
                <button
                  onClick={addToCart}
                  disabled={selectedAppliances.length === 0}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    selectedAppliances.length === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700 transform hover:scale-105 shadow-lg'
                  }`}
                >
                  <ShoppingCart size={20} />
                  Add to Cart ({selectedAppliances.length})
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appliances Selection Popup */}
      {isAppliancesPopupOpen && <AppliancesPopup />}

    </div>
  );
}