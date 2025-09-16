'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Sprout, Sparkles, TrendingUp } from 'lucide-react'

interface SplashScreenProps {
  onComplete?: () => void
  duration?: number
}

export default function SplashScreen({ onComplete, duration = 4000 }: SplashScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  const steps = [
    { icon: Sprout, text: 'Growing Intelligence', color: '#16A085' },
    { icon: Sparkles, text: 'AI Processing', color: '#1ABC9C' },
    { icon: TrendingUp, text: 'Predicting Success', color: '#E67E22' }
  ]

  useEffect(() => {
    const stepDuration = duration / (steps.length + 1)
    
    const intervals = steps.map((_, index) => 
      setTimeout(() => {
        setCurrentStep(index)
      }, stepDuration * index)
    )

    const completeTimeout = setTimeout(() => {
      setIsVisible(false)
      setTimeout(() => {
        onComplete?.()
      }, 500)
    }, duration)

    return () => {
      intervals.forEach(clearTimeout)
      clearTimeout(completeTimeout)
    }
  }, [duration, onComplete, steps.length])

  if (!isVisible) return null

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-primary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-10" />
      
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center text-white">
        {/* Logo and title */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <div className="relative mx-auto w-24 h-24 mb-6">
            <motion.div
              className="absolute inset-0 rounded-full bg-white/20 backdrop-blur-sm"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
            <div className="relative z-10 flex items-center justify-center w-full h-full">
              <Sprout className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <motion.h1
            className="font-display text-4xl md:text-6xl font-bold mb-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            CropPredict
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl font-medium text-white/90"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            AI-Powered Agricultural Intelligence
          </motion.p>
        </motion.div>

        {/* Loading steps */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          {steps.map((step, index) => {
            const IconComponent = step.icon
            const isActive = index === currentStep
            const isCompleted = index < currentStep

            return (
              <motion.div
                key={index}
                className="flex items-center justify-center space-x-3"
                initial={{ opacity: 0, x: -50 }}
                animate={{ 
                  opacity: isActive || isCompleted ? 1 : 0.3,
                  x: 0,
                  scale: isActive ? 1.1 : 1
                }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className={`p-2 rounded-full ${
                    isCompleted 
                      ? 'bg-success' 
                      : isActive 
                        ? 'bg-white/20' 
                        : 'bg-white/10'
                  }`}
                  animate={isActive ? {
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <IconComponent className="w-5 h-5" />
                </motion.div>
                
                <motion.span
                  className={`text-lg font-medium ${
                    isActive ? 'text-white' : 'text-white/70'
                  }`}
                  animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {step.text}
                </motion.span>
                
                {isActive && (
                  <motion.div
                    className="flex space-x-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 bg-white rounded-full"
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0]
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.2
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="mt-8 w-64 mx-auto"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-white to-accent-300 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Government branding */}
        <motion.div
          className="mt-8 text-sm text-white/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <p>Powered by Government of Odisha</p>
          <p className="mt-1">Electronics & IT Department</p>
        </motion.div>
      </div>

      {/* Skip button */}
      <motion.button
        className="absolute bottom-8 right-8 px-4 py-2 text-white/70 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => {
          setIsVisible(false)
          setTimeout(() => onComplete?.(), 100)
        }}
        aria-label="Skip splash screen"
      >
        Skip
      </motion.button>

      {/* Screen reader announcement */}
      <div className="sr-only" aria-live="polite">
        Loading agricultural intelligence platform. Current step: {steps[currentStep]?.text}
      </div>
    </motion.div>
  )
}