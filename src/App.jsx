import { useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import './App.css';

function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/forgot-password';

  return (
    <div className="app">
      {!isAuthPage && <Header />}
      <main className={`main-content ${isAuthPage ? 'auth-main' : ''}`}>
        <AppRoutes />
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default App;