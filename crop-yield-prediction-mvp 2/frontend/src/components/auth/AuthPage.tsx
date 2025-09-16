'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Phone, User, Eye, EyeOff, ArrowRight, Shield, Languages } from 'lucide-react'
import LanguageSelector from './LanguageSelector'

const loginSchema = z.object({
  farmerId: z.string()
    .min(6, 'Farmer ID must be at least 6 characters')
    .max(20, 'Farmer ID must be less than 20 characters')
    .regex(/^[A-Z0-9]+$/, 'Farmer ID must contain only uppercase letters and numbers'),
  phoneNumber: z.string()
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number'),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .optional()
})

type LoginFormData = z.infer<typeof loginSchema>

interface AuthPageProps {
  onLogin?: (data: LoginFormData) => void
}

export default function AuthPage({ onLogin }: AuthPageProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [authStep, setAuthStep] = useState<'language' | 'login' | 'verify' | 'success'>('language')
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'hi' | 'or'>('en')
  const [verificationCode, setVerificationCode] = useState('')
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange'
  })

  const farmerId = watch('farmerId')
  const phoneNumber = watch('phoneNumber')

  const handleLanguageSelect = (language: 'en' | 'hi' | 'or') => {
    setSelectedLanguage(language)
    setAuthStep('login')
  }

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      setAuthStep('verify')
      // In real app, this would send SMS OTP
    } catch (error) {
      console.error('Login error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerification = async () => {
    if (verificationCode.length === 6) {
      setIsLoading(true)
      
      try {
        await new Promise(resolve => setTimeout(resolve, 1000))
        setAuthStep('success')
        setTimeout(() => {
          onLogin?.({ farmerId, phoneNumber })
        }, 2000)
      } catch (error) {
        console.error('Verification error:', error)
      } finally {
        setIsLoading(false)
      }
    }
  }

  const texts = {
    en: {
      welcome: 'Welcome to CropPredict',
      subtitle: 'Your AI-powered farming companion',
      farmerId: 'Farmer ID',
      farmerIdPlaceholder: 'Enter your Farmer ID (e.g., OD123456)',
      phoneNumber: 'Mobile Number',
      phonePlaceholder: 'Enter your 10-digit mobile number',
      password: 'Password (Optional)',
      passwordPlaceholder: 'Create or enter password',
      login: 'Continue',
      verifyTitle: 'Verify Your Mobile',
      verifySubtitle: 'Enter the 6-digit code sent to your mobile number',
      resendCode: 'Resend Code',
      verify: 'Verify & Continue',
      successTitle: 'Welcome Back!',
      successSubtitle: 'Taking you to your dashboard...',
      selectLanguage: 'Select Your Language',
      govBranding: 'Government of Odisha Initiative',
      secureLogin: 'Secure Login with Farmer ID & Mobile'
    },
    hi: {
      welcome: 'CropPredict में आपका स्वागत है',
      subtitle: 'आपका AI-संचालित कृषि साथी',
      farmerId: 'किसान आईडी',
      farmerIdPlaceholder: 'अपना किसान आईडी दर्ज करें (जैसे OD123456)',
      phoneNumber: 'मोबाइल नंबर',
      phonePlaceholder: 'अपना 10-अंकीय मोबाइल नंबर दर्ज करें',
      password: 'पासवर्ड (वैकल्पिक)',
      passwordPlaceholder: 'पासवर्ड बनाएं या दर्ज करें',
      login: 'जारी रखें',
      verifyTitle: 'अपना मोबाइल सत्यापित करें',
      verifySubtitle: 'अपने मोबाइल नंबर पर भेजा गया 6-अंकीय कोड दर्ज करें',
      resendCode: 'कोड फिर से भेजें',
      verify: 'सत्यापित करें और जारी रखें',
      successTitle: 'वापस आपका स्वागत है!',
      successSubtitle: 'आपको डैशबोर्ड पर ले जा रहे हैं...',
      selectLanguage: 'अपनी भाषा चुनें',
      govBranding: 'ओडिशा सरकार की पहल',
      secureLogin: 'किसान आईडी और मोबाइल के साथ सुरक्षित लॉगिन'
    },
    or: {
      welcome: 'CropPredict ରେ ଆପଣଙ୍କୁ ସ୍ୱାଗତ',
      subtitle: 'ଆପଣଙ୍କର AI-ଚାଳିତ କୃଷି ସାଥୀ',
      farmerId: 'କୃଷକ ଆଇଡି',
      farmerIdPlaceholder: 'ଆପଣଙ୍କର କୃଷକ ଆଇଡି ଦିଅନ୍ତୁ (ଯେମିତି OD123456)',
      phoneNumber: 'ମୋବାଇଲ ନମ୍ବର',
      phonePlaceholder: 'ଆପଣଙ୍କର 10-ଅଙ୍କର ମୋବାଇଲ ନମ୍ବର ଦିଅନ୍ତୁ',
      password: 'ପାସୱର୍ଡ (ବୈକଳ୍ପିକ)',
      passwordPlaceholder: 'ପାସୱର୍ଡ ତିଆରି କରନ୍ତୁ କିମ୍ବା ଦିଅନ୍ତୁ',
      login: 'ଜାରି ରଖନ୍ତୁ',
      verifyTitle: 'ଆପଣଙ୍କର ମୋବାଇଲ ଯାଞ୍ଚ କରନ୍ତୁ',
      verifySubtitle: 'ଆପଣଙ୍କର ମୋବାଇଲ ନମ୍ବରରେ ପଠାଯାଇଥିବା 6-ଅଙ୍କର କୋଡ ଦିଅନ୍ତୁ',
      resendCode: 'କୋଡ ପୁଣି ପଠାନ୍ତୁ',
      verify: 'ଯାଞ୍ଚ କରନ୍ତୁ ଓ ଜାରି ରଖନ୍ତୁ',
      successTitle: 'ପୁଣି ସ୍ୱାଗତ!',
      successSubtitle: 'ଆପଣଙ୍କୁ ଡ୍ୟାସବୋର୍ଡକୁ ନେଇଯାଉଛୁ...',
      selectLanguage: 'ଆପଣଙ୍କର ଭାଷା ବାଛନ୍ତୁ',
      govBranding: 'ଓଡିଶା ସରକାରଙ୍କ ପଦକ୍ଷେପ',
      secureLogin: 'କୃଷକ ଆଇଡି ଓ ମୋବାଇଲ ସହିତ ସୁରକ୍ଷିତ ଲଗଇନ'
    }
  }

  const t = texts[selectedLanguage]

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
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

  if (authStep === 'language') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-500 via-primary-400 to-accent-400 flex items-center justify-center p-4">
        <LanguageSelector onSelect={handleLanguageSelect} />
      </div>
    )
  }

  if (authStep === 'success') {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
        <motion.div
          className="text-center text-white"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Shield className="w-10 h-10 text-white" />
          </motion.div>
          
          <h2 className="text-3xl font-bold font-display mb-4">{t.successTitle}</h2>
          <p className="text-xl text-white/80">{t.successSubtitle}</p>
          
          <motion.div
            className="mt-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-primary-400 to-accent-400 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-hero-pattern opacity-10" />
      
      <motion.div
        className="w-full max-w-md relative z-10"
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
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setAuthStep('language')}
                className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors"
                aria-label="Change language"
              >
                <Languages className="w-4 h-4" />
                <span className="text-sm">{selectedLanguage.toUpperCase()}</span>
              </button>
            </div>
            
            <h1 className="text-3xl font-bold font-display text-white mb-2">
              {t.welcome}
            </h1>
            <p className="text-white/80 text-lg">
              {t.subtitle}
            </p>
          </motion.div>

          {authStep === 'login' && (
            <motion.form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
              variants={itemVariants}
            >
              {/* Farmer ID */}
              <div>
                <label htmlFor="farmerId" className="block text-white font-medium mb-2">
                  {t.farmerId}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    {...register('farmerId')}
                    id="farmerId"
                    type="text"
                    placeholder={t.farmerIdPlaceholder}
                    className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                    style={{ textTransform: 'uppercase' }}
                  />
                  {errors.farmerId && (
                    <p className="mt-1 text-red-300 text-sm">{errors.farmerId.message}</p>
                  )}
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phoneNumber" className="block text-white font-medium mb-2">
                  {t.phoneNumber}
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    {...register('phoneNumber')}
                    id="phoneNumber"
                    type="tel"
                    placeholder={t.phonePlaceholder}
                    className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                  />
                  {errors.phoneNumber && (
                    <p className="mt-1 text-red-300 text-sm">{errors.phoneNumber.message}</p>
                  )}
                </div>
              </div>

              {/* Password (Optional) */}
              <div>
                <label htmlFor="password" className="block text-white font-medium mb-2">
                  {t.password}
                </label>
                <div className="relative">
                  <input
                    {...register('password')}
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t.passwordPlaceholder}
                    className="w-full pl-4 pr-12 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full bg-white text-primary-600 font-semibold py-3 px-6 rounded-lg hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-primary-600/30 border-t-primary-600 rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{t.login}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </motion.form>
          )}

          {authStep === 'verify' && (
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-2">{t.verifyTitle}</h2>
                <p className="text-white/80 mb-2">{t.verifySubtitle}</p>
                <p className="text-accent-300 font-medium">+91 {phoneNumber}</p>
              </div>

              <div>
                <input
                  type="text"
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full text-center py-3 px-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white text-2xl font-mono tracking-widest placeholder-white/50 focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all"
                />
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  className="text-white/70 hover:text-white transition-colors underline"
                >
                  {t.resendCode}
                </button>
              </div>

              <motion.button
                onClick={handleVerification}
                disabled={verificationCode.length !== 6 || isLoading}
                className="w-full bg-white text-primary-600 font-semibold py-3 px-6 rounded-lg hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-primary-600/30 border-t-primary-600 rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{t.verify}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </motion.div>
          )}

          {/* Footer */}
          <motion.div
            className="text-center mt-8 pt-6 border-t border-white/20"
            variants={itemVariants}
          >
            <div className="flex items-center justify-center space-x-2 text-white/60 text-sm mb-2">
              <Shield className="w-4 h-4" />
              <span>{t.secureLogin}</span>
            </div>
            <p className="text-white/50 text-xs">{t.govBranding}</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}