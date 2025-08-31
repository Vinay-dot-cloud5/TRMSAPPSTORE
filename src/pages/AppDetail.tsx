import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  ExternalLink, 
  ArrowLeft, 
  Calendar, 
  Tag,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { getApp } from '../firebase/firestore';
import { Auth } from '../components/Auth';
import type { App } from '../types';

export const AppDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [app, setApp] = useState<App | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [currentScreenshot, setCurrentScreenshot] = useState(0);
  const [showScreenshotModal, setShowScreenshotModal] = useState(false);

  useEffect(() => {
    const fetchApp = async () => {
      if (!id) {
        setError('App ID not provided');
        setLoading(false);
        return;
      }

      try {
        const appData = await getApp(id);
        if (appData) {
          setApp(appData);
        } else {
          setError('App not found');
        }
      } catch (err) {
        setError('Failed to load app details');
        console.error('Error fetching app:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchApp();
  }, [id]);

  const handleDownload = () => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    if (app?.downloadLink) {
      window.open(app.downloadLink, '_blank');
    }
  };

  const handleWebsiteClick = () => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    if (app?.websiteLink) {
      window.open(app.websiteLink, '_blank');
    }
  };

  const nextScreenshot = () => {
    if (app && app.screenshotUrls.length > 0) {
      setCurrentScreenshot((prev) => 
        prev === app.screenshotUrls.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevScreenshot = () => {
    if (app && app.screenshotUrls.length > 0) {
      setCurrentScreenshot((prev) => 
        prev === 0 ? app.screenshotUrls.length - 1 : prev - 1
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading app details...</p>
        </div>
      </div>
    );
  }

  if (error || !app) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div 
          className="text-center bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-red-400 text-6xl mb-4">404</div>
          <h2 className="text-2xl font-bold text-white mb-4">App Not Found</h2>
          <p className="text-gray-400 mb-6">{error || 'The app you\'re looking for doesn\'t exist.'}</p>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Store
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors duration-200"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Store</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* App Info */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-8 sticky top-24">
              {/* App Logo and Basic Info */}
              <div className="text-center mb-6">
                <img
                  src={app.logoUrl}
                  alt={`${app.name} logo`}
                  className="w-24 h-24 rounded-2xl object-cover border border-gray-600 mx-auto mb-4 shadow-lg"
                />
                <h1 className="text-2xl font-bold text-white mb-2">{app.name}</h1>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-900/50 text-blue-300 border border-blue-700 capitalize">
                  {app.category}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mb-6">
                <motion.button
                  onClick={handleDownload}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-medium hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="h-5 w-5" />
                  <span>Download App</span>
                </motion.button>

                {app.websiteLink && (
                  <motion.button
                    onClick={handleWebsiteClick}
                    className="w-full bg-gray-700 text-gray-300 py-4 rounded-xl font-medium hover:bg-gray-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <ExternalLink className="h-5 w-5" />
                    <span>Visit Website</span>
                  </motion.button>
                )}
              </div>

              {/* App Metadata */}
              <div className="space-y-4 text-sm">
                <div className="flex items-center space-x-3 text-gray-400">
                  <Calendar className="h-4 w-4" />
                  <span>Added {app.createdAt.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Tag className="h-4 w-4" />
                  <span className="capitalize">{app.category}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Screenshots and Description */}
          <motion.div 
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Description */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-8">
              <h2 className="text-xl font-bold text-white mb-4">About this app</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                {app.description}
              </p>
            </div>

            {/* Screenshots */}
            {app.screenshotUrls.length > 0 && (
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-8">
                <h2 className="text-xl font-bold text-white mb-6">Screenshots</h2>
                
                {/* Main Screenshot */}
                <div className="relative mb-6">
                  <motion.img
                    key={currentScreenshot}
                    src={app.screenshotUrls[currentScreenshot]}
                    alt={`${app.name} screenshot ${currentScreenshot + 1}`}
                    className="w-full h-auto max-h-96 object-contain rounded-xl border border-gray-600 cursor-pointer shadow-lg"
                    onClick={() => setShowScreenshotModal(true)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ scale: 1.02 }}
                  />
                  
                  {app.screenshotUrls.length > 1 && (
                    <>
                      <button
                        onClick={prevScreenshot}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        onClick={nextScreenshot}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Screenshot Thumbnails */}
                {app.screenshotUrls.length > 1 && (
                  <div className="flex space-x-3 overflow-x-auto pb-2">
                    {app.screenshotUrls.map((url, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentScreenshot(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden transition-all duration-200 ${
                          currentScreenshot === index
                            ? 'border-blue-500 ring-2 ring-blue-500/50'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                      >
                        <img
                          src={url}
                          alt={`Screenshot ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className="text-center mt-4">
                  <span className="text-gray-400 text-sm">
                    {currentScreenshot + 1} of {app.screenshotUrls.length}
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Full Screen Screenshot Modal */}
      <AnimatePresence>
        {showScreenshotModal && (
          <motion.div
            className="fixed inset-0 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowScreenshotModal(false)}
          >
            <motion.div
              className="relative max-w-7xl w-full max-h-[90vh] flex items-center justify-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowScreenshotModal(false)}
                className="absolute top-4 right-4 p-3 bg-black/50 hover:bg-black/70 text-white rounded-full transition-all duration-200 z-10"
              >
                <X className="h-6 w-6" />
              </button>

              <img
                src={app.screenshotUrls[currentScreenshot]}
                alt={`${app.name} screenshot ${currentScreenshot + 1}`}
                className="max-w-full max-h-full object-contain rounded-lg"
              />

              {app.screenshotUrls.length > 1 && (
                <>
                  <button
                    onClick={prevScreenshot}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-200"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={nextScreenshot}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-200"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
                {currentScreenshot + 1} of {app.screenshotUrls.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      {showAuth && (
        <Auth onClose={() => setShowAuth(false)} />
      )}
    </>
  );
};