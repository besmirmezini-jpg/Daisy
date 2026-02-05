import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-850 text-stone-300 py-12" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif text-cream mb-4">Fresh as a Daisy</h3>
            <p className="text-sm text-stone-400">
              Serving the best artisanal coffee and brunch crafted with locally sourced ingredients.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif text-cream mb-4">Contact Us</h4>
            <p className="mb-2">123 Blossom Avenue, Spring City</p>
            <p className="mb-2">hello@freshasadaisy.com</p>
            <p>(555) 123-4567</p>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-serif text-cream mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between md:justify-start gap-4">
                <span className="w-24">Mon - Fri:</span>
                <span className="text-cream">7:00 AM - 4:00 PM</span>
              </li>
              <li className="flex justify-between md:justify-start gap-4">
                <span className="w-24">Sat - Sun:</span>
                <span className="text-cream">8:00 AM - 5:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-12 pt-8 text-center text-xs text-stone-500">
          &copy; {new Date().getFullYear()} Fresh as a Daisy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;