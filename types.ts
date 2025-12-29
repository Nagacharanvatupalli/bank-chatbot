
export type UserRole = 'client' | 'staff' | null;

export type Language = 'en' | 'te' | 'hi';

export interface Translation {
  title: string;
  about: string;
  login: string;
  register: string;
  staff: string;
  client: string;
  logout: string;
  heroAccountTitle: string;
  heroAccountDesc: string;
  heroInsuranceTitle: string;
  heroInsuranceDesc: string;
  heroLoanTitle: string;
  heroLoanDesc: string;
  featuresTitle: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  chatPlaceholder: string;
  chatWelcome: string;
  footerCopy: string;
  phonePlaceholder: string;
  switchToRegister: string;
  switchToLogin: string;
  invalidPhone: string;
  userNotFound: string;
  registrationSuccess: string;
  selectRole: string;
  alreadyRegistered: string;
  otpPlaceholder: string;
  sendOtp: string;
  verifyOtp: string;
  invalidOtp: string;
  otpSent: string;
  changePhone: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
