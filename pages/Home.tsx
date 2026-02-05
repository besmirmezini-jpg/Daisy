import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Home: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Check if we need to scroll to a section (passed from navigation state)
    if (location.state && (location.state as any).targetId) {
      const { targetId } = location.state as any;
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 80; // Navbar offset
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
      
      // Clean up state (optional, but good practice in some routers, though history state persists)
      window.history.replaceState({}, document.title);
    } else {
        // If normal load, ensure top
        window.scrollTo(0, 0);
    }
  }, [location]);

  const scrollToLocation = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('location');
    if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-stone-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-60">
           <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Coffee shop ambiance" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif text-cream font-bold mb-6 tracking-tight animate-fade-in-up">
            Great Coffee. <br/> Better Brunch.
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-8 max-w-2xl mx-auto font-light">
            Start your day with ethically sourced beans and farm-fresh ingredients in a space designed for comfort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/menu" 
              className="bg-cream text-stone-900 px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-coffee-300 transition-colors shadow-lg"
            >
              View Menu
            </Link>
            <button 
              onClick={scrollToLocation}
              className="border-2 border-cream text-cream px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-cream hover:text-stone-900 transition-colors"
            >
              Find Us
            </button>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Barista pouring coffee" 
                className="rounded-lg shadow-xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <span className="text-coffee-700 font-bold uppercase tracking-widest text-sm">Our Story</span>
              <h2 className="text-4xl font-serif text-stone-900 mt-2 mb-6">Fresh as a Daisy</h2>
              <p className="text-stone-600 mb-6 leading-relaxed">
                We believe that brunch is not just a meal, it's a state of mind. Founded in 2023, 
                Fresh as a Daisy brings together the warmth of a neighborhood cafe with culinary excellence.
                Our beans are roasted locally, and our eggs come from happy chickens just down the road.
              </p>
              <p className="text-stone-600 mb-6 leading-relaxed">
                Whether you're here for a quick espresso or a long, lazy Sunday brunch with friends, 
                we promise to make your day a little brighter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location teaser */}
      <section id="location" className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif text-stone-900 mb-8">Come Visit Us</h2>
          <div className="aspect-w-16 aspect-h-9 h-96 w-full bg-stone-300 rounded-lg flex items-center justify-center overflow-hidden relative group">
             {/* Placeholder for map */}
             <img 
              src="https://images.unsplash.com/photo-1559305616-3a992a9b1c28?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80" 
              alt="Map location visual"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 flex items-center justify-center bg-stone-900/20">
                <div className="bg-cream p-6 rounded shadow-lg max-w-sm">
                  <h3 className="font-serif text-xl mb-2">Spring City Center</h3>
                  <p className="text-stone-600">123 Blossom Avenue<br/>Spring City, SC 90210</p>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noreferrer"
                    className="mt-4 inline-block text-coffee-700 font-bold underline"
                  >
                    Get Directions
                  </a>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;