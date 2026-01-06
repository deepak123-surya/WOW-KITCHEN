import { KitchenLayoutsGrid } from '../components/KitchenLayoutsGrid';
import { Header } from '../components/Headers';
import { Footer } from '../components/Footer';

export default function KitchenLayout() {
  return (
    <div>
      <Header/>
      <KitchenLayoutsGrid />
      <Footer/>
    </div>
  );
}