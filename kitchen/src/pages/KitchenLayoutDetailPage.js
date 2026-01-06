// import { useParams, useNavigate, useLocation } from 'react-router-dom';
// import { KitchenLayoutDetail } from '../components/KitchenLayoutDetail';
// import { kitchenLayouts } from '../data/kitchenLayouts';
// import { Header } from '../components/Headers';
// import { Footer } from '../components/Footer';

// export default function KitchenLayoutDetailPage() {
//   const { layoutId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   console.log('KitchenLayoutDetailPage - layoutId:', layoutId);
//   console.log('KitchenLayoutDetailPage - location state:', location.state);
  
//   // Get layout data from route state or find by ID
//   const layoutData = location.state?.layout || kitchenLayouts.find(layout => layout.id === layoutId);

//   const handleBack = () => {
//     console.log('Navigating back to kitchen layouts');
//     navigate('/kitchen-layouts');
//   };

//   if (!layoutData) {
//     return (
//       <div>
//         <Header />
//         <div className="min-h-screen flex items-center justify-center bg-gray-50">
//           <div className="text-center">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">Layout Not Found</h2>
//             <p className="text-gray-600 mb-6">The kitchen layout you're looking for doesn't exist.</p>
//             <button 
//               onClick={handleBack}
//               className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
//             >
//               Back to Layouts
//             </button>
//           </div>
//         </div>
//         <Footer />
//       </div>
//     );
//   }

//   return (
//     <div>
//       <Header />
//       <KitchenLayoutDetail 
//         selectedLayout={layoutData} 
//         onBack={handleBack} 
//       />
//       <Footer />
//     </div>
//   );
// }


import { useParams, useNavigate } from 'react-router-dom';
import { KitchenLayoutDetail } from '../components/KitchenLayoutDetail';
import { kitchenLayouts } from '../data/kitchenLayoutsData';
import { Header } from '../components/Headers';
import { Footer } from '../components/Footer';

export default function KitchenLayoutDetailPage() {
  const { layoutId } = useParams();
  const navigate = useNavigate();
  
  console.log('KitchenLayoutDetailPage - layoutId:', layoutId);
  
  // Find layout data by ID from the data file
  const layoutData = kitchenLayouts.find(layout => layout.id === layoutId);

  const handleBack = () => {
    console.log('Navigating back to kitchen layouts');
    navigate('/kitchen-layouts');
  };

  if (!layoutData) {
    return (
      <div>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Layout Not Found</h2>
            <p className="text-gray-600 mb-6">The kitchen layout you're looking for doesn't exist.</p>
            <button 
              onClick={handleBack}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Back to Layouts
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />
      <KitchenLayoutDetail 
        selectedLayout={layoutData} 
        onBack={handleBack} 
      />
      <Footer />
    </div>
  );
}