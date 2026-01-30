
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import BiblePosts from './pages/BiblePosts';
import ReadBible from './pages/ReadBible';
import AdminDashboard from './pages/AdminDashboard';
import FaithAssistant from './pages/FaithAssistant';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import GalleryPage from './pages/Gallery';
import { AuthState, User, Language } from './types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  });

  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('bsr_lang');
    return (saved as Language) || 'English';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('bsr_lang', lang);
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('bsr_current_user');
    if (savedUser) {
      setAuth({
        user: JSON.parse(savedUser),
        isAuthenticated: true,
      });
    }
  }, []);

  const handleLogin = (user: User) => {
    setAuth({ user, isAuthenticated: true });
    localStorage.setItem('bsr_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setAuth({ user: null, isAuthenticated: false });
    localStorage.removeItem('bsr_current_user');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Navbar auth={auth} onLogout={handleLogout} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/posts" element={<BiblePosts />} />
              <Route path="/read" element={<ReadBible />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/ai-assistant" element={<FaithAssistant />} />
              <Route 
                path="/login" 
                element={!auth.isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} 
              />
              <Route 
                path="/signup" 
                element={!auth.isAuthenticated ? <Signup onLogin={handleLogin} /> : <Navigate to="/" />} 
              />
              <Route 
                path="/admin" 
                element={
                  auth.isAuthenticated && auth.user?.role === 'admin' 
                  ? <AdminDashboard user={auth.user} /> 
                  : <Navigate to="/login" />
                } 
              />
            </Routes>
          </main>
          
          <footer className="bg-blue-950 text-white pt-24 pb-12 px-4 border-t border-blue-900">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-16 mb-20">
                <div className="col-span-1 md:col-span-1 lg:col-span-1">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center text-blue-950 font-black text-2xl shadow-lg">B</div>
                    <span className="text-2xl font-bold tracking-tight">Bible Society<br/><span className="text-yellow-500">of Rwanda</span></span>
                  </div>
                  <p className="text-blue-300 leading-relaxed mb-6 font-light text-sm">
                    Promoting the Word of God through quality translation, affordable publication, and wide distribution since 1977.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-bold mb-8 border-b border-blue-900 pb-2">Ministry Tools</h4>
                  <ul className="space-y-4">
                    <li><Link to="/read" className="text-blue-300 hover:text-yellow-500 transition-colors">Bible Reader</Link></li>
                    <li><Link to="/gallery" className="text-blue-300 hover:text-yellow-500 transition-colors">Ministry Gallery</Link></li>
                    <li><Link to="/posts" className="text-blue-300 hover:text-yellow-500 transition-colors">Scripture Reflections</Link></li>
                    <li><Link to="/ai-assistant" className="text-blue-300 hover:text-yellow-500 transition-colors flex items-center gap-2">Faith AI Assistant</Link></li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold mb-8 border-b border-blue-900 pb-2">Our Society</h4>
                  <ul className="space-y-4">
                    <li><Link to="/about" className="text-blue-300 hover:text-yellow-500 transition-colors">About BSR</Link></li>
                    <li><Link to="/contact" className="text-blue-300 hover:text-yellow-500 transition-colors">Contact Us</Link></li>
                    <li><a href="#" className="text-blue-300 hover:text-yellow-500 transition-colors">Annual Reports</a></li>
                    <li><a href="#" className="text-blue-300 hover:text-yellow-500 transition-colors font-bold text-yellow-500">Donate Now</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold mb-8 border-b border-blue-900 pb-2">Global Network</h4>
                  <ul className="space-y-4">
                    <li><a href="https://www.unitedbiblesocieties.org" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-yellow-500 transition-colors flex items-center gap-2">United Bible Societies ↗</a></li>
                    <li><a href="https://www.biblesociety.org.uk" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-yellow-500 transition-colors flex items-center gap-2">Bible Society UK ↗</a></li>
                    <li><a href="https://americanbible.org" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-yellow-500 transition-colors flex items-center gap-2">American Bible Soc. ↗</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold mb-8 border-b border-blue-900 pb-2">Contact BSR</h4>
                  <ul className="space-y-4 text-blue-300 font-light text-sm">
                    <li className="flex items-start gap-3 text-xs">
                      <span className="text-white font-bold">Rep:</span> Kubwimana Jado
                    </li>
                    <li className="flex items-start gap-3 text-xs">
                      <span className="text-white font-bold">Digital:</span> Mukunzi Fabien
                    </li>
                    <li className="flex items-start gap-3 pt-2">
                      <span>📍</span> Kigali, Rwanda. BP 435
                    </li>
                    <li className="flex items-start gap-3">
                      <span>✉️</span> mukunzifabien5@gmail.com
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-12 border-t border-blue-900 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-blue-700 text-xs font-bold tracking-widest uppercase">
                  © {new Date().getFullYear()} Bible Society of Rwanda. A Member of United Bible Societies.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </LanguageContext.Provider>
  );
};

export default App;
