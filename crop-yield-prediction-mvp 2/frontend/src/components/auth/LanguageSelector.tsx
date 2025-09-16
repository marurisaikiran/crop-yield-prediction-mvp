'use client'

import { motion } from 'framer-motion'
import { Globe, Check } from 'lucide-react'

interface LanguageSelectorProps {
  onSelect: (language: 'en' | 'hi' | 'or') => void
}

const languages = [
  {
    code: 'en' as const,
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    description: 'Continue in English'
  },
  {
    code: 'hi' as const,
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    description: 'हिन्दी में जारी रखें'
  },
  {
    code: 'or' as const,
    name: 'Odia',
    nativeName: 'ଓଡିଆ',
    flag: '🏴',
    description: 'ଓଡିଆରେ ଜାରି ରଖନ୍ତୁ'
  }
]

export default function LanguageSelector({ onSelect }: LanguageSelectorProps) {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.div
      className="w-full max-w-lg mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="glass rounded-2xl p-8 shadow-2xl backdrop-blur-md border border-white/20"
        variants={itemVariants}
      >
        {/* Header */}
        <motion.div className="text-center mb-8" variants={itemVariants}>
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Globe className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold font-display text-white mb-2">
            Select Language
          </h1>
          <p className="text-white/80 text-lg">
            Choose your preferred language
          </p>
        </motion.div>

        {/* Language Options */}
        <motion.div className="space-y-4" variants={itemVariants}>
          {languages.map((language, index) => (
            <motion.button
              key={language.code}
              onClick={() => onSelect(language.code)}
              className="w-full p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl hover:bg-white/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 group"
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-2xl">{language.flag}</span>
                  <div className="text-left">
                    <div className="text-white font-semibold text-lg">
                      {language.nativeName}
                    </div>
                    <div className="text-white/70 text-sm">
                      {language.name}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-white/60 text-sm group-hover:text-white/80 transition-colors">
                    {language.description}
                  </span>
                  <motion.div
                    className="w-6 h-6 border border-white/40 rounded-full flex items-center justify-center group-hover:border-white/60 transition-colors"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="w-2 h-2 bg-white/60 rounded-full group-hover:bg-white/80 transition-colors" />
                  </motion.div>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center mt-8 pt-6 border-t border-white/20"
          variants={itemVariants}
        >
          <p className="text-white/60 text-sm mb-2">
            AI-Powered Crop Yield Prediction Platform
          </p>
          <p className="text-white/40 text-xs">
            Government of Odisha • Electronics & IT Department
          </p>
        </motion.div>
      </motion.div>

      {/* Additional info */}
      <motion.div
        className="mt-6 text-center text-white/60 text-sm"
        variants={itemVariants}
      >
        <p>
          You can change your language preference anytime in settings
        </p>
      </motion.div>
    </motion.div>
  )
}