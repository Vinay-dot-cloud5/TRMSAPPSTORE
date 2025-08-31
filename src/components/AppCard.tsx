import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, ExternalLink, Eye } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import type { App } from '../types';

interface AppCardProps {
  app: App;
  onAuthRequired: () => void;
}

export const AppCard = ({ app, onAuthRequired }: AppCardProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleDownload = () => {
    if (!user) {
      onAuthRequired();
      return;
    }
    window.open(app.downloadLink, '_blank');
  };

  const handleWebsiteClick = () => {
    if (!user) {
      onAuthRequired();
      return;
    }
    if (app.websiteLink) {
      window.open(app.websiteLink, '_blank');
    }
  };

  const handleCardClick = () => {
    navigate(`/app/${app.id}`);
  };

  const handleViewScreenshots = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/app/${app.id}`);
  };

  return (
    <motion.div
      className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl overflow-hidden group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      onClick={handleCardClick}
    >
      <div className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          <div className="flex-shrink-0">
            <img
              src={app.logoUrl}
              alt={`${app.name} logo`}
              className="w-16 h-16 rounded-xl object-cover border border-gray-600"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-white truncate mb-1">
              {app.name}
            </h3>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-900/50 text-blue-300 border border-blue-700">
              {app.category}
            </span>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-3 leading-relaxed">
          {app.description}
        </p>

        {app.screenshotUrls.length > 0 && (
          <div className="mb-4">
            <button
              onClick={handleViewScreenshots}
              className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 text-sm transition-colors duration-200"
            >
              <Eye className="h-4 w-4" />
              <span>View Screenshots ({app.screenshotUrls.length})</span>
            </button>
          </div>
        )}

        <div className="flex space-x-3">
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              handleDownload();
            }}
            className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-3 rounded-lg font-medium hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </motion.button>

          {app.websiteLink && (
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                handleWebsiteClick();
              }}
              className="px-4 py-3 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              title="Visit Website"
            >
              <ExternalLink className="h-4 w-4" />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};