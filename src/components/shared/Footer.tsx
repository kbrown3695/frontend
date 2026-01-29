import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ChevronUp,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDarkMode } from '../../context/DarkModeContext';
import { useAuth } from '../../context/AuthContext';
import logo from '/jobhunt.jpg';

export default function Footer() {
  const { isDark } = useDarkMode();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExternalLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  // Navigation links
  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/packages', label: 'Packages' },
    { path: '/find-job', label: 'Find Jobs' },
    { path: '/community', label: 'Community' },
  ];

  const resourceLinks = [
    { path: '/help-center', label: 'Help Center' },
    { path: '/faq', label: 'FAQs' },
    { path: '/contact-support', label: 'Contact Support' },
    { path: '/privacy-policy', label: 'Privacy Policy' },
    { path: '/terms-of-service', label: 'Terms of Service' },
  ];

  const socialLinks = [
    {
      icon: Facebook,
      url: 'https://www.facebook.com/profile.php?id=61584796086016',
      label: 'Facebook',
    },
    {
      icon: Twitter,
      url: 'https://x.com/home',
      label: 'Twitter',
    },
    {
      icon: Linkedin,
      url: 'http://www.linkedin.com/in/find-work-261a53393',
      label: 'LinkedIn',
    },
    {
      icon: Instagram,
      url: 'https://www.instagram.com/findworkke/',
      label: 'Instagram',
    },
  ];

  return (
    <footer
      className={`py-12 mt-auto ${
        isDark ? 'bg-gray-900 text-gray-300' : 'bg-gray-800 text-gray-300'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={logo}
                alt="FindWork"
                className="h-12 w-12 rounded-full border-2 border-sky-500"
              />
              <span className="text-2xl font-bold text-white">FindWork</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Connecting talented individuals with great opportunities. Hire
              local workers fast and get matched in hours.
            </p>
            <div className="flex items-center space-x-2 text-gray-400 mb-2">
              <MapPin size={16} />
              <span className="text-sm">Nairobi, Kenya</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 mb-2">
              <Phone size={16} />
              <span className="text-sm">+254 700 000 000</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <Mail size={16} />
              <span className="text-sm">support@findwork.com</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className={`block transition-colors duration-300 hover:text-sky-400 text-left ${
                      isActivePath(link.path)
                        ? 'text-sky-400 font-medium'
                        : 'text-gray-400'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">Resources</h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className={`block transition-colors duration-300 hover:text-sky-400 text-left ${
                      isActivePath(link.path)
                        ? 'text-sky-400 font-medium'
                        : 'text-gray-400'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-lg">
              Stay Connected
            </h3>

            {/* Social Media */}
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => (
                <button
                  key={social.label}
                  onClick={() => handleExternalLink(social.url)}
                  className="p-2 bg-gray-700 rounded-lg hover:bg-sky-600 transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </button>
              ))}
            </div>

            {/* Quick Action Buttons */}
            <div className="space-y-3">
              {!user && (
                <>
                  <button
                    onClick={() => handleNavigation('/signup')}
                    className="w-full bg-sky-600 text-white py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors duration-300 text-sm font-medium"
                  >
                    Get Started Free
                  </button>
                  <button
                    onClick={() => handleNavigation('/login')}
                    className="w-full border border-gray-600 text-gray-300 py-2 px-4 rounded-lg hover:border-sky-400 hover:text-sky-400 transition-colors duration-300 text-sm"
                  >
                    Sign In
                  </button>
                </>
              )}
              {user && (
                <button
                  onClick={() => handleNavigation('/dashboard')}
                  className="w-full bg-sky-600 text-white py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors duration-300 text-sm font-medium"
                >
                  Go to Dashboard
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              <p>
                © {currentYear} FindWork. All rights reserved. | Built with ❤️
                in Kenya
              </p>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <button
                onClick={scrollToTop}
                className="hover:text-sky-400 transition-colors duration-300 flex items-center space-x-1"
              >
                <ChevronUp size={16} />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
