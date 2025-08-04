import RetailDashboard from './components/RetailDashboard';
import TransportDashboard from './components/TransportDashboard';
import SupplyDashboard from './components/SupplyDashboard';
import { Routes , Route } from 'react-router-dom';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<RetailDashboard />} />
        <Route path="/transport" element={<TransportDashboard />} />
        <Route path="/supply" element={<SupplyDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
