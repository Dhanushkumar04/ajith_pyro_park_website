import React from 'react';
import { Instagram, Phone, MessageCircle, ShieldCheck, Truck, CreditCard, Sparkles } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const Footer = () => {
  return (
    <footer className="glass-card rounded-none border-x-0 border-b-0 mt-12 sm:mt-20 pt-10 sm:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6 text-center sm:text-left">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-accent-pink to-accent-gold bg-clip-text text-transparent">
              Ajith Pyro Parks
            </h2>
            <p className="text-secondary text-sm leading-relaxed">
              Premium quality fireworks delivered to your doorstep. Making your celebrations brighter and safer since 2023. Our commitment to excellence ensures every spark is a memory.
            </p>
            <div className="flex space-x-4 justify-center sm:justify-start">
              <a href="tel:+919047512640" className="p-2 bg-white/5 hover:bg-green-600 rounded-lg transition-all duration-300" title="Call Us">
                <Phone size={20} />
              </a>
              <a href="https://www.instagram.com/abdularavin/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-gradient-to-tr hover:from-purple-600 hover:to-pink-500 rounded-lg transition-all duration-300" title="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/919047512640" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-green-500 rounded-lg transition-all duration-300" title="WhatsApp">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Location QR Code */}
          <div className="space-y-6 text-center sm:text-left">
            <h3 className="text-lg font-semibold text-accent-gold">Find Our Store</h3>
            <a
              href="https://maps.app.goo.gl/pyy3VmtojuerS376A?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mx-auto sm:mx-0 p-3 bg-white rounded-xl shadow-lg hover:shadow-accent-pink/30 transition-all duration-300 hover:scale-105"
            >
              <QRCodeSVG
                value="https://maps.app.goo.gl/pyy3VmtojuerS376A?g_st=aw"
                size={typeof window !== 'undefined' && window.innerWidth < 640 ? 110 : 140}
                bgColor="#ffffff"
                fgColor="#1a1a2e"
                level="H"
                includeMargin={false}
              />
            </a>
            <p className="text-xs text-secondary mt-2">Scan to open in Google Maps</p>
          </div>

          {/* Contact */}
          <div className="space-y-6 text-center sm:text-left">
            <h3 className="text-lg font-semibold text-accent-gold">Contact Us</h3>
            <ul className="space-y-4 text-sm text-secondary">
              <li>1/725, Sivakasi to Vembakottai<br />Road, Vembakottai, Sivakasi</li>
              <li>Tamil Nadu - 626123</li>
              <li>Phone: +91-9047512640<br />+91-8925359750</li>
              <li>Email: support@ajithpyro.com</li>
            </ul>
          </div>

          {/* Pricelist QR Code */}
          <div className="space-y-6 text-center sm:text-left">
            <h3 className="text-lg font-semibold text-accent-gold">Our Pricelist</h3>
            <a
              href="/Ajith-Pyro-Park-Pricelist-2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mx-auto sm:mx-0 p-3 bg-white rounded-xl shadow-lg hover:shadow-accent-gold/30 transition-all duration-300 hover:scale-105"
            >
              <QRCodeSVG
                value={`${window.location.origin}/Ajith-Pyro-Park-Pricelist-2025.pdf`}
                size={typeof window !== 'undefined' && window.innerWidth < 640 ? 110 : 140}
                bgColor="#ffffff"
                fgColor="#1a1a2e"
                level="H"
                includeMargin={false}
              />
            </a>
            <p className="text-xs text-secondary mt-2">Scan to view pricelist</p>
            <a
              href="/Ajith-Pyro-Park-Pricelist-2025.pdf"
              download="Ajith Pyro Park Pricelist - 2025.pdf"
              className="inline-flex items-center gap-2 text-sm text-accent-gold hover:text-white transition-colors justify-center sm:justify-start"
            >
              📥 Download PDF
            </a>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 py-6 sm:py-8 border-t border-white/10">
          <div className="flex items-center justify-center sm:justify-start gap-3 text-sm text-secondary">
            <Truck className="text-accent-pink flex-shrink-0" size={24} />
            <span>Free Shipping<br /><span className="text-[10px]">On orders above ₹2000</span></span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3 text-sm text-secondary">
            <ShieldCheck className="text-accent-gold flex-shrink-0" size={24} />
            <span>Secure Payment<br /><span className="text-[10px]">100% Protected</span></span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3 text-sm text-secondary">
            <Sparkles className="text-accent-purple flex-shrink-0" size={24} />
            <span>Premium Quality<br /><span className="text-[10px]">ISO Certified</span></span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3 text-sm text-secondary">
            <CreditCard className="text-accent-pink flex-shrink-0" size={24} />
            <span>Multiple Modes<br /><span className="text-[10px]">UPI / Cards / COD</span></span>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-white/10 text-center text-xs text-secondary">
          <p>© {new Date().getFullYear()} Ajith Pyro Parks. All rights reserved. Premium Fireworks Since 2023.</p>
          <div className="mt-4 flex justify-center space-x-6">
            <span className="opacity-50">Visa</span>
            <span className="opacity-50">Mastercard</span>
            <span className="opacity-50">UPI</span>
            <span className="opacity-50">Razorpay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
