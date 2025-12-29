
import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from '../constants';
import { Language, UserRole } from '../types';
import { auth, db } from '../services/firebase';
import { 
  RecaptchaVerifier, 
  signInWithPhoneNumber, 
  ConfirmationResult 
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

interface LoginModalProps {
  lang: Language;
  onClose: () => void;
  onLogin: (role: UserRole) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ lang, onClose, onLogin }) => {
  const t = TRANSLATIONS[lang];
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [role, setRole] = useState<UserRole>('client');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [appVerifier, setAppVerifier] = useState<RecaptchaVerifier | null>(null);

  useEffect(() => {
    // Initialize Recaptcha for the current mount of the modal
    let verifier: RecaptchaVerifier | null = null;
    try {
      verifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': () => {
          console.debug('Recaptcha solved');
        }
      });
      setAppVerifier(verifier);
    } catch (err) {
      console.error("Recaptcha initialization error:", err);
      setError("Failed to initialize security verification.");
    }

    return () => {
      if (verifier) {
        try {
          verifier.clear();
        } catch (e) {
          console.debug("Error clearing verifier", e);
        }
      }
    };
  }, []);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsProcessing(true);

    if (phone.length < 10) {
      setError(t.invalidPhone);
      setIsProcessing(false);
      return;
    }

    if (!appVerifier) {
      setError("Security verification not ready. Please try again.");
      setIsProcessing(false);
      return;
    }

    const formattedPhone = phone.startsWith('+') ? phone : `+91${phone}`; 

    try {
      const result = await signInWithPhoneNumber(auth, formattedPhone, appVerifier);
      setConfirmationResult(result);
      setStep('otp');
    } catch (err: any) {
      console.error("Phone Auth Error:", err);
      // auth/internal-error is often a generic failure in Recaptcha or Domain Auth
      if (err.code === 'auth/internal-error') {
        setError("An internal security error occurred. Please refresh or check your internet connection.");
      } else {
        setError(err.message || "Failed to send OTP.");
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsProcessing(true);

    if (!confirmationResult) {
      setError("Session expired. Please request OTP again.");
      setStep('phone');
      setIsProcessing(false);
      return;
    }

    try {
      const result = await confirmationResult.confirm(otp);
      const user = result.user;

      const userDocRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userDocRef);

      if (mode === 'register') {
        if (userDoc.exists()) {
          onLogin(userDoc.data().role as UserRole);
        } else {
          await setDoc(userDocRef, {
            phone: user.phoneNumber,
            role: role,
            createdAt: new Date()
          });
          setSuccess(t.registrationSuccess);
          setTimeout(() => onLogin(role), 1500);
        }
      } else {
        if (userDoc.exists()) {
          onLogin(userDoc.data().role as UserRole);
        } else {
          setError(t.userNotFound);
        }
      }
    } catch (err: any) {
      console.error("OTP Verification Error:", err);
      setError(t.invalidOtp);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              {mode === 'login' ? t.login : t.register}
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div id="recaptcha-container"></div>

          {step === 'phone' ? (
            <form onSubmit={handlePhoneSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.phonePlaceholder}</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 text-slate-900 sm:text-sm transition-all"
                    placeholder="e.g. 9876543210"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{t.selectRole}</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRole('client')}
                      className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                        role === 'client' ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                      <span>{t.client}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('staff')}
                      className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                        role === 'staff' ? 'bg-orange-600 border-orange-600 text-white shadow-md' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      <span>{t.staff}</span>
                    </button>
                  </div>
                </div>
              )}

              {error && <p className="text-red-500 text-xs italic bg-red-50 p-2 rounded-lg border border-red-100">{error}</p>}

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 px-4 rounded-xl text-white font-bold shadow-lg transition-all active:scale-95 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 flex items-center justify-center"
              >
                {isProcessing ? (
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : t.sendOtp}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMode(mode === 'login' ? 'register' : 'login');
                    setError(null);
                  }}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-4"
                >
                  {mode === 'login' ? t.switchToRegister : t.switchToLogin}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleOtpVerify} className="space-y-6">
              <div className="text-center mb-2">
                <p className="text-sm text-slate-500 mb-1">{t.otpSent}</p>
                <p className="text-sm font-bold text-slate-900">{phone}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.otpPlaceholder}</label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  autoFocus
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="block w-full px-4 py-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 text-slate-900 text-center text-2xl font-mono tracking-[0.5em] transition-all"
                  placeholder="000000"
                />
              </div>

              {error && <p className="text-red-500 text-xs italic bg-red-50 p-2 rounded-lg border border-red-100">{error}</p>}
              {success && <p className="text-emerald-500 text-xs italic bg-emerald-50 p-2 rounded-lg border border-emerald-100">{success}</p>}

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 px-4 rounded-xl text-white font-bold shadow-lg transition-all active:scale-95 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 flex items-center justify-center"
              >
                {isProcessing ? (
                   <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ) : t.verifyOtp}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setStep('phone');
                    setOtp('');
                    setError(null);
                  }}
                  className="text-sm font-semibold text-slate-500 hover:text-slate-700 underline underline-offset-4"
                >
                  {t.changePhone}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
