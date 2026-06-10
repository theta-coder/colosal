import React, { useState } from 'react';
import { ScreenId, Address, Product, CartItem, Order } from '../types';
import { products } from '../data';
import { Eye, EyeOff, User, MapPin, Heart, ShoppingBag, ListOrdered, ClipboardList, CheckCircle2, Trash2, ArrowLeft, Download, ExternalLink, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface AccountViewsProps {
  screenId: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (login: boolean) => void;
  wishlist: Product[];
  onRemoveFromWishlist: (p: Product) => void;
  onAddToCart: (p: Product, size: string, color: string) => void;
}

export default function AccountViews({
  screenId,
  onNavigate,
  isLoggedIn,
  setIsLoggedIn,
  wishlist,
  onRemoveFromWishlist,
  onAddToCart
}: AccountViewsProps) {
  // Global View toggle scroll helper
  const handleNav = (screen: ScreenId) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    onNavigate(screen);
  };

  // 1. Password visible states
  const [showPass, setShowPass] = useState(false);
  const [showPassConfirm, setShowPassConfirm] = useState(false);

  // Form input states
  const [loginEmail, setLoginEmail] = useState('ahmed@email.com');
  const [loginPassword, setLoginPassword] = useState('password123');

  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerPass, setRegisterPass] = useState('');
  const [registerAgree, setRegisterAgree] = useState(false);

  // Forgot / Reset Success toggles
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSubmitted, setForgotSubmitted] = useState(false);

  const [resetPass, setResetPass] = useState('');
  const [resetPassConfirm, setResetPassConfirm] = useState('');
  const [resetSubmitted, setResetSubmitted] = useState(false);

  // Dashboard state variables (Addresses listing)
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 'addr1',
      label: 'Home',
      name: 'Ahmed Khan',
      phone: '+92 300 1234567',
      address1: '24-B Street 5, DHA Phase 4',
      address2: 'Near DHA Sector Park',
      city: 'Lahore',
      province: 'Punjab',
      postalCode: '54000',
      isDefault: true
    },
    {
      id: 'addr2',
      label: 'Office',
      name: 'Ahmed Khan',
      phone: '+92 321 9876543',
      address1: 'Plot 12, Block C, Gulberg III',
      address2: 'Arfa Software Technology Park',
      city: 'Lahore',
      province: 'Punjab',
      postalCode: '54660',
      isDefault: false
    }
  ]);

  // Add Address Form Modal
  const [isAddrFormOpen, setIsAddrFormOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [addrName, setAddrName] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [addr1, setAddr1] = useState('');
  const [addr2, setAddr2] = useState('');
  const [addrCity, setAddrCity] = useState('Lahore');
  const [addrProvince, setAddrProvince] = useState('Punjab');
  const [addrPostal, setAddrPostal] = useState('');
  const [addrLabel, setAddrLabel] = useState<'Home' | 'Office' | 'Other'>('Home');
  const [addrIsDefault, setAddrIsDefault] = useState(false);

  // Order List Tab state
  const [orderTab, setOrderTab] = useState<'All' | 'Processing' | 'In Transit' | 'Delivered' | 'Cancelled' | 'Returned'>('All');

  // Static profile details update
  const [profileName, setProfileName] = useState('Ahmed Khan');
  const [profileEmail, setProfileEmail] = useState('ahmed@email.com');
  const [profilePhone, setProfilePhone] = useState('+92 300 1234567');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    handleNav(ScreenId.USER_DASHBOARD);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    handleNav(ScreenId.USER_DASHBOARD);
  };

  const openAddAddress = () => {
    setEditingAddressId(null);
    setAddrName('Ahmed Khan');
    setAddrPhone('+92 300 1234567');
    setAddr1('');
    setAddr2('');
    setAddrCity('Lahore');
    setAddrProvince('Punjab');
    setAddrPostal('54000');
    setAddrLabel('Home');
    setAddrIsDefault(false);
    setIsAddrFormOpen(true);
  };

  const openEditAddress = (addr: Address) => {
    setEditingAddressId(addr.id);
    setAddrName(addr.name);
    setAddrPhone(addr.phone);
    setAddr1(addr.address1);
    setAddr2(addr.address2 || '');
    setAddrCity(addr.city);
    setAddrProvince(addr.province);
    setAddrPostal(addr.postalCode);
    setAddrLabel(addr.label);
    setAddrIsDefault(addr.isDefault);
    setIsAddrFormOpen(true);
  };

  const saveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAddressId) {
      // Edit Address
      setAddresses(addresses.map(a => {
        if (a.id === editingAddressId) {
          return {
            ...a,
            name: addrName,
            phone: addrPhone,
            address1: addr1,
            address2: addr2,
            city: addrCity,
            province: addrProvince,
            postalCode: addrPostal,
            label: addrLabel,
            isDefault: addrIsDefault
          };
        }
        return addrIsDefault ? { ...a, isDefault: false } : a;
      }));
    } else {
      // Add Address
      const newAddr: Address = {
        id: `addr_${Date.now()}`,
        label: addrLabel,
        name: addrName,
        phone: addrPhone,
        address1: addr1,
        address2: addr2,
        city: addrCity,
        province: addrProvince,
        postalCode: addrPostal,
        isDefault: addrIsDefault
      };
      setAddresses([...addresses.map(a => addrIsDefault ? { ...a, isDefault: false } : a), newAddr]);
    }
    setIsAddrFormOpen(false);
  };

  const deleteAddress = (id: string) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  const toggleDefaultAddress = (id: string) => {
    setAddresses(addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    })));
  };

  const renderBreadcrumb = (currentLabel: string) => (
    <div className="py-4 text-3xs uppercase tracking-widest text-[#C5A880] flex items-center gap-1.5 font-sans mb-6">
      <span onClick={() => handleNav(ScreenId.HOME)} className="cursor-pointer hover:text-amber-700">Home</span>
      <span>&gt;</span>
      <span className="text-stone-850 font-bold">{currentLabel}</span>
    </div>
  );

  // ------------------------------------------------------------------------
  // 1. REGISTRATION FORM PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.REGISTER) {
    return (
      <div id="register-page" className="max-w-md mx-auto px-4 py-16 font-sans">
        <div className="bg-white p-8 border border-stone-150 rounded-lg shadow-sm text-center">
          <h1 id="register-title" className="text-xl md:text-2xl font-display font-medium text-stone-900">Create Your Account</h1>
          <p className="text-3xs text-stone-500 mt-1.5 leading-relaxed uppercase tracking-wider">
            Join VELOUR for faster checkout and exclusive member deals.
          </p>

          <form onSubmit={handleRegisterSubmit} className="mt-8 text-left space-y-4">
            <div>
              <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">Full Name</label>
              <input
                type="text"
                placeholder=" अहमद खान (Ahmed Khan)"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                required
                className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="ahmed@email.com"
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
                required
                className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">Phone Number</label>
              <input
                type="text"
                placeholder="+92 300 0000000"
                value={registerPhone}
                onChange={(e) => setRegisterPhone(e.target.value)}
                required
                className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Min. 8 characters"
                  value={registerPass}
                  onChange={(e) => setRegisterPass(e.target.value)}
                  required
                  className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                id="agree-checkbox"
                checked={registerAgree}
                onChange={(e) => setRegisterAgree(e.target.checked)}
                className="mt-0.5 rounded text-amber-600 border-stone-300 focus:ring-amber-500 cursor-pointer"
                required
              />
              <label htmlFor="agree-checkbox" className="text-5xs text-stone-500 leading-normal">
                I agree to the <span className="underline hover:text-amber-700 cursor-pointer" onClick={() => handleNav(ScreenId.PRIVACY_POLICY)}>Terms & Conditions</span> and <span className="underline hover:text-amber-700 cursor-pointer" onClick={() => handleNav(ScreenId.PRIVACY_POLICY)}>Privacy Policy</span> of VELOUR PK.
              </label>
            </div>

            <button
              id="submit-register"
              type="submit"
              className="w-full h-10 bg-stone-900 hover:bg-amber-700 text-white font-bold uppercase text-2xs tracking-widest rounded-sm transition-colors mt-6 cursor-pointer"
            >
              Create Account
            </button>
          </form>

          {/* Social login divider */}
          <div className="flex items-center my-6">
            <div className="grow h-px bg-stone-200" />
            <span className="text-5xs uppercase text-stone-400 tracking-widest px-3 font-semibold">or sign up with</span>
            <div className="grow h-px bg-stone-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2 border border-stone-200 rounded text-4xs uppercase tracking-wider font-semibold text-stone-700 hover:bg-stone-50">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24">
                <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 5.92 1 1 5.92 1 12s4.92 11 11.24 11c6.59 0 11-4.63 11-11.2 0-.756-.08-1.336-.18-1.785H12.24z" fill="#EA4335" />
              </svg>
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-2 border border-stone-200 rounded text-4xs uppercase tracking-wider font-semibold text-stone-700 hover:bg-stone-50">
              <svg className="h-3.5 w-3.5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
              <span>Facebook</span>
            </button>
          </div>

          <p className="text-4xs text-stone-500 mt-8">
            Already have an account?{' '}
            <span onClick={() => handleNav(ScreenId.LOGIN)} className="text-amber-700 font-bold hover:underline cursor-pointer">
              Login here
            </span>
          </p>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 2. LOGIN PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.LOGIN) {
    return (
      <div id="login-page" className="max-w-md mx-auto px-4 py-16 font-sans">
        <div className="bg-white p-8 border border-stone-150 rounded-lg shadow-sm text-center">
          <h1 id="login-title" className="text-xl md:text-2xl font-display font-medium text-stone-900">Welcome Back</h1>
          <p className="text-3xs text-stone-500 mt-1.5 leading-relaxed uppercase tracking-wider font-sans">
            Login to access your orders, wishlist, and saved addresses.
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-8 text-left space-y-4">
            <div>
              <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">Email Address</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Your password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" className="rounded text-amber-600 border-stone-300 focus:ring-amber-500 h-3.5 w-3.5" />
                <span className="text-4xs text-stone-500 font-medium">Remember me</span>
              </label>
              <span
                onClick={() => handleNav(ScreenId.FORGOT_PASSWORD)}
                className="text-4xs text-amber-700 font-semibold hover:underline cursor-pointer"
              >
                Forgot Password?
              </span>
            </div>

            <button
              id="submit-login"
              type="submit"
              className="w-full h-10 bg-stone-900 hover:bg-amber-700 text-white font-bold uppercase text-2xs tracking-widest rounded-sm transition-colors mt-6 cursor-pointer"
            >
              Login
            </button>
          </form>

          {/* Social login divider */}
          <div className="flex items-center my-6">
            <div className="grow h-px bg-stone-200" />
            <span className="text-5xs uppercase text-stone-400 tracking-widest px-3 font-semibold">or login with</span>
            <div className="grow h-px bg-stone-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2 border border-stone-200 rounded text-4xs uppercase tracking-wider font-semibold text-stone-700 hover:bg-stone-50">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24">
                <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 5.92 1 12s4.92 11 11.24 11c6.59 0 11-4.63 11-11.2 0-.756-.08-1.336-.18-1.785H12.24z" fill="#EA4335" />
              </svg>
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-2 border border-stone-200 rounded text-4xs uppercase tracking-wider font-semibold text-stone-700 hover:bg-stone-50">
              <svg className="h-3.5 w-3.5" fill="#1877F2" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
              <span>Facebook</span>
            </button>
          </div>

          <p className="text-4xs text-stone-500 mt-8">
            Do not have an account?{' '}
            <span onClick={() => handleNav(ScreenId.REGISTER)} className="text-amber-700 font-bold hover:underline cursor-pointer">
              Create one — it is free
            </span>
          </p>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 3. FORGOT PASSWORD VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.FORGOT_PASSWORD) {
    const handleForgotSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setForgotSubmitted(true);
    };

    return (
      <div id="forgot-password" className="max-w-md mx-auto px-4 py-16 font-sans">
        <div className="bg-white p-8 border border-stone-150 rounded-lg shadow-sm text-center">
          {!forgotSubmitted ? (
            <>
              <h1 id="forgot-title" className="text-xl md:text-2xl font-display font-medium text-stone-900">Forgot Your Password?</h1>
              <p className="text-3xs text-stone-500 mt-1.5 leading-relaxed uppercase tracking-wider font-sans mb-6">
                No worries. Enter your email and we will send you a reset link.
              </p>

              <form onSubmit={handleForgotSubmit} className="text-left space-y-4">
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    required
                    className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <button
                  id="submit-forgot"
                  type="submit"
                  className="w-full h-10 bg-stone-900 hover:bg-amber-700 text-white font-bold uppercase text-2xs tracking-widest rounded-sm transition-colors mt-6 cursor-pointer"
                >
                  Send Reset Link
                </button>
              </form>

              <div className="mt-6">
                <span onClick={() => handleNav(ScreenId.LOGIN)} className="text-4xs text-[#C5A880] font-bold hover:underline cursor-pointer inline-flex items-center gap-1">
                  <ArrowLeft className="h-3 w-3" /> Back to Login
                </span>
              </div>
            </>
          ) : (
            <div className="space-y-4 text-center">
              <div className="h-12 w-12 bg-amber-50 text-amber-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-6 w-6 stroke-[1.5]" />
              </div>
              <h2 className="text-lg font-semibold text-stone-900">Check Your Email</h2>
              <p className="text-3xs text-stone-605 max-w-sm mx-auto leading-relaxed font-sans">
                We have sent a comprehensive password reset link to <strong>{forgotEmail || 'ahmed@email.com'}</strong>. Please check your inbox and spam folders.
              </p>
              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => handleNav(ScreenId.RESET_PASSWORD)}
                  className="px-4 py-2 bg-stone-900 text-white font-bold text-3xs uppercase tracking-widest rounded hover:bg-amber-700 transition"
                >
                  Proceed to Reset Screen (Demo link)
                </button>
                <p className="text-5xs text-stone-400">
                  Did not receive it?{' '}
                  <span onClick={() => setForgotSubmitted(false)} className="text-amber-700 font-bold hover:underline cursor-pointer">
                    Resend Email
                  </span>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 4. RESET PASSWORD VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.RESET_PASSWORD) {
    const handleResetSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setResetSubmitted(true);
    };

    return (
      <div id="reset-password" className="max-w-md mx-auto px-4 py-16 font-sans">
        <div className="bg-white p-8 border border-stone-150 rounded-lg shadow-sm text-center">
          {!resetSubmitted ? (
            <>
              <h1 id="reset-title" className="text-xl md:text-2xl font-display font-medium text-stone-900">Set New Password</h1>
              <p className="text-3xs text-stone-500 mt-1.5 leading-relaxed uppercase tracking-wider font-sans mb-6">
                Your new password must be at least 8 characters long.
              </p>

              <form onSubmit={handleResetSubmit} className="text-left space-y-4">
                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">New Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      placeholder="Min. 8 characters"
                      value={resetPass}
                      onChange={(e) => setResetPass(e.target.value)}
                      required
                      className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 cursor-pointer"
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5">Confirm New Password</label>
                  <div className="relative">
                    <input
                      type={showPassConfirm ? 'text' : 'password'}
                      placeholder="Repeat your password"
                      value={resetPassConfirm}
                      onChange={(e) => setResetPassConfirm(e.target.value)}
                      required
                      className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassConfirm(!showPassConfirm)}
                      className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 cursor-pointer"
                    >
                      {showPassConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  id="submit-reset"
                  type="submit"
                  className="w-full h-10 bg-stone-900 hover:bg-amber-700 text-white font-bold uppercase text-2xs tracking-widest rounded-sm transition-colors mt-6 cursor-pointer"
                >
                  Reset Password
                </button>
              </form>
            </>
          ) : (
            <div className="space-y-4 text-center">
              <div className="h-12 w-12 bg-amber-50 text-amber-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-semibold text-stone-900">Password Updated!</h2>
              <p className="text-3xs text-stone-500 max-w-sm mx-auto leading-relaxed">
                Your password has been changed. You can now login with your new credentials.
              </p>
              <button
                onClick={() => {
                  setResetSubmitted(false);
                  handleNav(ScreenId.LOGIN);
                }}
                className="w-full py-2 bg-stone-900 text-white font-bold text-3xs uppercase tracking-widest rounded hover:bg-amber-700 transition cursor-pointer"
              >
                Go to Login
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Helper sidebar layout for User Account dashboards
  const renderDashboardSidebar = (activeTab: string) => (
    <div className="bg-white border border-stone-150 rounded-lg p-4 flex flex-col gap-1.5 h-auto">
      <div className="border-b border-stone-100 pb-3 mb-3 text-center">
        <div className="h-14 w-14 bg-stone-100 text-stone-800 rounded-full mx-auto flex items-center justify-center font-display font-bold text-lg border border-stone-200">AK</div>
        <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wide mt-2">{profileName}</h4>
        <span className="text-5xs text-stone-405 font-medium">{profileEmail}</span>
      </div>
      <button
        onClick={() => handleNav(ScreenId.USER_DASHBOARD)}
        className={`w-full text-left text-2xs uppercase tracking-wider font-semibold py-2.5 px-3.5 rounded flex items-center gap-2 cursor-pointer transition ${
          activeTab === 'dashboard' ? 'bg-amber-600 text-white' : 'text-stone-605 hover:bg-stone-50 hover:text-stone-900'
        }`}
      >
        <User className="h-3.5 w-3.5" />
        <span>Dashboard</span>
      </button>
      <button
        onClick={() => handleNav(ScreenId.MY_ORDERS)}
        className={`w-full text-left text-2xs uppercase tracking-wider font-semibold py-2.5 px-3.5 rounded flex items-center gap-2 cursor-pointer transition ${
          activeTab === 'orders' ? 'bg-amber-600 text-white' : 'text-stone-605 hover:bg-stone-50 hover:text-stone-900'
        }`}
      >
        <ClipboardList className="h-3.5 w-3.5" />
        <span>My Orders</span>
      </button>
      <button
        onClick={() => handleNav(ScreenId.WISHLIST)}
        className={`w-full text-left text-2xs uppercase tracking-wider font-semibold py-2.5 px-3.5 rounded flex items-center gap-2 cursor-pointer transition ${
          activeTab === 'wishlist' ? 'bg-amber-600 text-white' : 'text-stone-605 hover:bg-stone-50 hover:text-stone-900'
        }`}
      >
        <Heart className="h-3.5 w-3.5" />
        <span>My Wishlist</span>
      </button>
      <button
        onClick={() => handleNav(ScreenId.SAVED_ADDRESSES)}
        className={`w-full text-left text-2xs uppercase tracking-wider font-semibold py-2.5 px-3.5 rounded flex items-center gap-2 cursor-pointer transition ${
          activeTab === 'addresses' ? 'bg-amber-600 text-white' : 'text-stone-605 hover:bg-stone-50 hover:text-stone-900'
        }`}
      >
        <MapPin className="h-3.5 w-3.5" />
        <span>Saved Addresses</span>
      </button>
      <div className="border-t border-stone-100 my-2 pt-2" />
      <button
        onClick={() => {
          setIsLoggedIn(false);
          handleNav(ScreenId.LOGIN);
        }}
        className="w-full text-left text-2xs uppercase tracking-wider font-bold py-2.5 px-3.5 text-rose-600 hover:bg-rose-50 rounded flex items-center gap-2 cursor-pointer transition"
      >
        <span>Logout Account</span>
      </button>
    </div>
  );

  // ------------------------------------------------------------------------
  // 5. USER DASHBOARD OVERVIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.USER_DASHBOARD) {
    const handleProfileSave = (e: React.FormEvent) => {
      e.preventDefault();
      setIsEditingProfile(false);
    };

    return (
      <div id="user-dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('My Account')}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">{renderDashboardSidebar('dashboard')}</div>
          
          <div className="lg:col-span-3 space-y-6">
            {/* Welcome Card */}
            <div className="p-6 bg-stone-900 rounded-lg text-white flex items-center justify-between gap-4 shadow-sm border border-stone-800">
              <div className="space-y-1">
                <h3 className="text-base md:text-lg font-display">Welcome back, {profileName}! 👋</h3>
                <p className="text-3xs text-stone-300">You are a valued platinum member since March 2023.</p>
              </div>
              <span className="text-3xs tracking-widest font-mono uppercase bg-amber-600 text-[#FAF9F6] px-2.5 py-1 rounded">Silver Level</span>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white border border-stone-100 rounded-lg p-5 text-center flex flex-col justify-center">
                <span className="text-3xs uppercase tracking-widest text-stone-400 font-bold mb-1">Total Orders</span>
                <span className="text-xl font-bold text-stone-900">12</span>
                <span className="text-5xs text-emerald-605 font-semibold mt-1">✓ All packets matched</span>
              </div>
              <div className="bg-white border border-stone-100 rounded-lg p-5 text-center flex flex-col justify-center">
                <span className="text-3xs uppercase tracking-widest text-stone-400 font-bold mb-1">Wishlist Items</span>
                <span className="text-xl font-bold text-stone-900">{wishlist.length || 7}</span>
                <span onClick={() => handleNav(ScreenId.WISHLIST)} className="text-5xs text-amber-700 font-semibold mt-1 cursor-pointer hover:underline">Explore items →</span>
              </div>
              <div className="bg-white border border-stone-100 rounded-lg p-5 text-center flex flex-col justify-center">
                <span className="text-3xs uppercase tracking-widest text-stone-400 font-bold mb-1">Saved Addresses</span>
                <span className="text-xl font-bold text-stone-900">{addresses.length}</span>
                <span onClick={() => handleNav(ScreenId.SAVED_ADDRESSES)} className="text-5xs text-amber-700 font-semibold mt-1 cursor-pointer hover:underline">Manage addresses →</span>
              </div>
            </div>

            {/* Recent Orders mini table */}
            <div className="bg-white border border-stone-100 rounded-lg p-5 shadow-xs">
              <div className="flex items-center justify-between pb-3.5 border-b border-stone-100 mb-4">
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-widest">Recent Orders</h3>
                <span onClick={() => handleNav(ScreenId.MY_ORDERS)} className="text-3xs font-semibold text-amber-700 hover:underline cursor-pointer">
                  View All Orders →
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-3xs text-stone-700">
                  <thead>
                    <tr className="bg-stone-50 border-b border-stone-100">
                      <th className="p-3 font-semibold text-stone-500 uppercase">Order ID</th>
                      <th className="p-3 font-semibold text-stone-500 uppercase">Date</th>
                      <th className="p-3 font-semibold text-stone-500 uppercase">Pack Size</th>
                      <th className="p-3 font-semibold text-stone-500 uppercase font-sans">Payment</th>
                      <th className="p-3 font-semibold text-stone-500 uppercase">Status</th>
                      <th className="p-3 font-semibold text-stone-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-stone-50">
                      <td className="p-3 font-mono font-bold text-stone-900">#VLR-2024-008472</td>
                      <td className="p-3">14 Nov 2024</td>
                      <td className="p-3">3 items</td>
                      <td className="p-3">Rs. 8,547</td>
                      <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-5xs uppercase tracking-wide font-semibold">In Transit</span></td>
                      <td className="p-3"><span onClick={() => handleNav(ScreenId.ORDER_DETAIL)} className="text-amber-700 font-bold hover:underline cursor-pointer">View Details</span></td>
                    </tr>
                    <tr className="border-b border-stone-50">
                      <td className="p-3 font-mono font-bold text-stone-900">#VLR-2024-007891</td>
                      <td className="p-3">2 Oct 2024</td>
                      <td className="p-3">1 item</td>
                      <td className="p-3">Rs. 2,999</td>
                      <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-5xs uppercase tracking-wide font-semibold">Delivered</span></td>
                      <td className="p-3"><span onClick={() => handleNav(ScreenId.ORDER_DETAIL)} className="text-[#C5A880] font-bold hover:underline cursor-pointer">View Details</span></td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-bold text-stone-900">#VLR-2024-006543</td>
                      <td className="p-3">15 Sep 2024</td>
                      <td className="p-3">2 items</td>
                      <td className="p-3 font-sans">Rs. 5,298</td>
                      <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-5xs uppercase tracking-wide font-semibold">Delivered</span></td>
                      <td className="p-3"><span onClick={() => handleNav(ScreenId.ORDER_DETAIL)} className="text-[#C5A880] font-bold hover:underline cursor-pointer">View Details</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Account details card and Profile Edit */}
            <div className="bg-white border border-stone-100 rounded-lg p-5 shadow-xs">
              <h3 className="text-xs font-bold text-stone-900 uppercase tracking-widest pb-3.5 border-b border-stone-100 mb-4">Account Profile Details</h3>
              
              {!isEditingProfile ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-3xs font-sans text-stone-605">
                  <div className="space-y-1">
                    <span className="block text-stone-400 font-bold uppercase text-4xs">Full Name:</span>
                    <strong className="text-stone-850 text-xs block">{profileName}</strong>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-stone-400 font-bold uppercase text-4xs">Email Address:</span>
                    <strong className="text-stone-850 text-xs block">{profileEmail}</strong>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-stone-400 font-bold uppercase text-4xs">Phone Number:</span>
                    <strong className="text-stone-850 text-xs block">{profilePhone}</strong>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-stone-400 font-bold uppercase text-4xs">Member Status:</span>
                    <strong className="text-stone-850 text-xs text-amber-700 block">Premium (Est. 2023)</strong>
                  </div>
                  <button
                    onClick={() => setIsEditingProfile(true)}
                    className="md:col-span-2 mt-4 px-4 py-2 bg-stone-900 text-white hover:bg-amber-700 transition cursor-pointer text-4xs uppercase tracking-widest font-semibold text-center rounded-sm w-32"
                  >
                    Edit Profile
                  </button>
                </div>
              ) : (
                <form onSubmit={handleProfileSave} className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5 font-sans">Full Name</label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      required
                      className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5 font-sans">Email Address</label>
                    <input
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                      required
                      className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1.5 font-sans">Phone Number</label>
                    <input
                      type="text"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      required
                      className="w-full text-xs px-3 py-2 border border-stone-200 rounded outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-emerald-600 text-white hover:bg-emerald-750 transition text-4xs uppercase tracking-widest font-bold cursor-pointer"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      className="px-4 py-2 border border-stone-250 text-stone-700 hover:bg-stone-50 transition text-4xs uppercase tracking-widest font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 6. MY ORDERS PAGE (List)
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.MY_ORDERS) {
    const ordersList = [
      { id: '#VLR-2024-008472', date: '14 Nov 2024', summary: 'Printed Lawn Shirt & Trouser', total: 8547, status: 'In Transit', method: 'Cash on Delivery' },
      { id: '#VLR-2024-007891', date: '2 Oct 2024', summary: "Men's Linen Kurta (White)", total: 2999, status: 'Delivered', method: 'Credit Card' },
      { id: '#VLR-2024-006543', date: '15 Sep 2024', summary: 'Girls Summer Frock, Cargo Shorts', total: 5298, status: 'Delivered', method: 'JazzCash' },
      { id: '#VLR-2024-005118', date: '3 Aug 2024', summary: "Men's Slim Fit Denim", total: 3499, status: 'Delivered', method: 'Cash on Delivery' },
      { id: '#VLR-2024-004122', date: '12 Jul 2024', summary: 'Floral Maxi Sundress (Rose)', total: 3299, status: 'Delivered', method: 'EasyPaisa' },
      { id: '#VLR-2024-003509', date: '19 Jun 2024', summary: 'Classic Men Waistcoat Black', total: 2799, status: 'Returned', method: 'Bank Transfer' },
      { id: '#VLR-2024-002100', date: '5 May 2024', summary: 'Kids Summer Tracksuit Set', total: 2099, status: 'Delivered', method: 'Cash on Delivery' },
      { id: '#VLR-2024-001004', date: '10 Apr 2024', summary: "Men's Classic Polo White", total: 1799, status: 'Cancelled', method: 'Credit Card' }
    ];

    const getStatusBadge = (status: string) => {
      switch (status) {
        case 'Delivered':
          return <span className="px-2.5 py-1 text-5xs font-bold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-sm">Delivered</span>;
        case 'In Transit':
          return <span className="px-2.5 py-1 text-5xs font-bold uppercase tracking-wide bg-blue-50 text-blue-700 border border-blue-100 rounded-sm">In Transit</span>;
        case 'Processing':
          return <span className="px-2.5 py-1 text-5xs font-bold uppercase tracking-wide bg-amber-50 text-amber-700 border border-amber-100 rounded-sm">Processing</span>;
        case 'Cancelled':
          return <span className="px-2.5 py-1 text-5xs font-bold uppercase tracking-wide bg-rose-50 text-rose-700 border border-rose-100 rounded-sm">Cancelled</span>;
        case 'Returned':
          return <span className="px-2.5 py-1 text-5xs font-bold uppercase tracking-wide bg-stone-100 text-stone-700 border border-stone-200 rounded-sm">Returned</span>;
        default:
          return null;
      }
    };

    const filteredOrders = orderTab === 'All' ? ordersList : ordersList.filter(o => o.status === orderTab);

    return (
      <div id="my-orders-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('My Accounts > My Orders')}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">{renderDashboardSidebar('orders')}</div>

          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-100 pb-4">
              <h1 id="orders-title" className="text-xl font-display font-semibold text-stone-900">My Orders</h1>
              <p className="text-5xs text-stone-500 uppercase font-bold">Manage and return shipments</p>
            </div>

            {/* Filter Tabs horizontals */}
            <div className="flex flex-wrap gap-1 bg-stone-50 p-1.5 rounded-lg border border-stone-100 overflow-x-auto">
              {['All', 'Processing', 'In Transit', 'Delivered', 'Cancelled', 'Returned'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setOrderTab(tab as any)}
                  className={`px-3 py-1.5 rounded-sm text-5xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                    orderTab === tab
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  {tab} ({(tab === 'All' ? ordersList : ordersList.filter(o => o.status === tab)).length})
                </button>
              ))}
            </div>

            {/* Orders Table markup */}
            <div className="bg-white border border-stone-150 rounded-lg overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-3xs text-stone-700">
                  <thead>
                    <tr className="bg-stone-50/80 border-b border-stone-100 font-semibold uppercase text-stone-500">
                      <th className="p-3.5">Order ID</th>
                      <th className="p-3.5">Date Placed</th>
                      <th className="p-3.5">Items Summary</th>
                      <th className="p-3.5">Total Bill</th>
                      <th className="p-3.5">Payment Method</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredOrders.length > 0 ? (
                      filteredOrders.map((ord, idx) => (
                        <tr key={idx} className="hover:bg-stone-50/40">
                          <td className="p-3.5 font-mono font-bold text-stone-900">{ord.id}</td>
                          <td className="p-3.5 font-medium">{ord.date}</td>
                          <td className="p-3.5 text-stone-500 line-clamp-1 max-w-xs">{ord.summary}</td>
                          <td className="p-3.5 font-bold text-stone-900">Rs. {ord.total.toLocaleString()}</td>
                          <td className="p-3.5 text-stone-500">{ord.method}</td>
                          <td className="p-3.5">{getStatusBadge(ord.status)}</td>
                          <td className="p-3.5 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleNav(ScreenId.ORDER_DETAIL)}
                                className="text-3xs font-bold text-amber-700 hover:underline cursor-pointer"
                              >
                                View
                              </button>
                              <span>|</span>
                              <button
                                onClick={() => handleNav(ScreenId.SHOP)}
                                className="text-3xs font-semibold text-stone-500 hover:text-stone-900 cursor-pointer"
                              >
                                Reorder
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="p-10 text-center text-stone-400 font-sans">
                          No orders recorded inside this filter category.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination footer */}
            <div className="flex items-center justify-between pt-4 text-3xs text-stone-400">
              <span>Showing 1–{filteredOrders.length} of {filteredOrders.length} matching entries</span>
              <div className="flex items-center gap-1">
                <button disabled className="px-2.5 py-1 border border-stone-200 text-stone-300 rounded cursor-not-allowed">Prev</button>
                <button className="px-2.5 py-1 bg-stone-900 text-[#FAF9F6] rounded font-semibold">1</button>
                <button disabled className="px-2.5 py-1 border border-stone-200 text-stone-300 rounded cursor-not-allowed font-sans">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 7. SINGLE ORDER DETAIL PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.ORDER_DETAIL) {
    return (
      <div id="order-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('My Account > My Orders > #VLR-2024-008472')}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">{renderDashboardSidebar('orders')}</div>

          <div className="lg:col-span-3 space-y-6">
            {/* Status Banner */}
            <div className="p-5 bg-blue-50/70 border border-blue-100 rounded-lg text-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-semibold">🚚 Your order is In Transit — Expected delivery 17–19 November 2024</span>
              <button
                onClick={() => handleNav(ScreenId.ORDER_TRACKING)}
                className="px-4 py-1.5 bg-blue-600 font-semibold hover:bg-blue-700 text-white rounded text-3xs uppercase tracking-wider transition cursor-pointer"
              >
                Track Shipment
              </button>
            </div>

            {/* Action Buttons Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-stone-150">
              <h1 id="order-title" className="text-lg font-display font-semibold text-stone-900">Order #VLR-2024-008472</h1>
              <div className="flex items-center gap-3">
                <button className="px-3.5 py-1.5 border border-stone-300 hover:bg-stone-50 rounded text-3xs font-semibold uppercase tracking-wider cursor-pointer text-stone-700 flex items-center gap-1">
                  <Download className="h-3 w-3" />
                  Invoice PDF
                </button>
                <button onClick={() => handleNav(ScreenId.CONTACT_US)} className="px-3.5 py-1.5 border border-stone-300 hover:bg-stone-50 rounded text-3xs font-semibold uppercase tracking-wider cursor-pointer text-stone-700 flex items-center gap-1 font-sans">
                  <HelpCircle className="h-3 w-3" />
                  Need Help?
                </button>
              </div>
            </div>

            {/* Order Info Grid (4-box layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-stone-750">
              <div className="bg-white border border-stone-100 rounded-lg p-4 space-y-1">
                <span className="text-4xs text-stone-400 font-bold uppercase block1">Order Date</span>
                <span className="text-xs font-bold text-stone-850 block">14 November 2024</span>
                <span className="text-5xs text-stone-400 block font-mono">Placed at 2:34 PM</span>
              </div>
              <div className="bg-white border border-stone-100 rounded-lg p-4 space-y-1">
                <span className="text-4xs text-stone-400 font-bold uppercase block">Payment Channel</span>
                <span className="text-xs font-bold text-stone-850 block">Cash on Delivery</span>
                <span className="text-5xs text-amber-600 block font-semibold uppercase">Pending Collection</span>
              </div>
              <div className="bg-white border border-stone-100 rounded-lg p-4 space-y-1">
                <span className="text-4xs text-stone-400 font-bold uppercase block">Shipping To</span>
                <span className="text-xs font-bold text-stone-850 block">Ahmed Khan</span>
                <span className="text-5xs text-stone-500 block leading-tight font-sans">DHA Phase 4, Lahore, Pakistan</span>
              </div>
              <div className="bg-white border border-stone-100 rounded-lg p-4 space-y-1">
                <span className="text-4xs text-stone-400 font-bold uppercase block animate-pulse">Liaison Agent</span>
                <span className="text-xs font-bold text-stone-850 block">TCS Express</span>
                <span className="text-5xs text-blue-700 block font-bold font-mono">ID: TCS-987654321</span>
              </div>
            </div>

            {/* Items Table details */}
            <div className="bg-white border border-stone-150 rounded-lg overflow-hidden">
              <div className="p-4 bg-stone-50 border-b border-stone-100">
                <h3 className="text-2xs font-bold uppercase tracking-wider text-stone-900">Garment Breakdown</h3>
              </div>
              <div className="divide-y divide-stone-100 text-xs">
                {/* Item 1 */}
                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src="https://picsum.photos/seed/bloom/150/200" alt="Bloom" className="h-12 w-9 rounded object-cover object-center bg-stone-100" referrerPolicy="no-referrer" />
                    <div className="space-y-0.5">
                      <h4 className="text-3xs font-bold text-stone-850">Printed Lawn 3-Piece Suit — Sage Green</h4>
                      <div className="text-5xs text-stone-400 uppercase tracking-wider font-semibold">Size: M | Fabric: Lawn</div>
                    </div>
                  </div>
                  <div className="text-right space-y-0.5 whitespace-nowrap">
                    <span className="block text-3xs text-stone-500">1 x Rs. 2,999</span>
                    <strong className="block text-2xs text-stone-900">Rs. 2,999</strong>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src="https://picsum.photos/seed/menkurta/150/200" alt="Kurta" className="h-12 w-9 rounded object-cover object-center bg-stone-100" referrerPolicy="no-referrer" />
                    <div className="space-y-0.5">
                      <h4 className="text-3xs font-bold text-stone-850">Men's Linen Kurta — White</h4>
                      <div className="text-5xs text-stone-400 uppercase tracking-wider font-semibold">Size: L | Fabric: Linen</div>
                    </div>
                  </div>
                  <div className="text-right space-y-0.5 whitespace-nowrap">
                    <span className="block text-3xs text-stone-500">2 x Rs. 2,499</span>
                    <strong className="block text-2xs text-stone-900">Rs. 4,998</strong>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src="https://picsum.photos/seed/girlfrock/150/200" alt="Frock" className="h-12 w-9 rounded object-cover object-center bg-stone-100" referrerPolicy="no-referrer" />
                    <div className="space-y-0.5">
                      <h4 className="text-3xs font-bold text-stone-850">Girls Summer Frock — Pink</h4>
                      <div className="text-5xs text-stone-400 uppercase tracking-wider font-semibold">Age: 6-7Y | Fabric: Cotton</div>
                    </div>
                  </div>
                  <div className="text-right space-y-0.5 whitespace-nowrap">
                    <span className="block text-3xs text-stone-500">1 x Rs. 1,499</span>
                    <strong className="block text-2xs text-stone-900">Rs. 1,499</strong>
                  </div>
                </div>
              </div>

              {/* Subtotal metrics summary */}
              <div className="p-4 border-t border-stone-100 bg-stone-50/50 text-3xs space-y-2 font-sans max-w-sm ml-auto">
                <div className="flex items-center justify-between text-stone-500">
                  <span>Cart Subtotal</span>
                  <span>Rs. 9,496</span>
                </div>
                <div className="flex items-center justify-between text-rose-600 font-semibold">
                  <span>Discount (Coupon VELOUR10)</span>
                  <span>- Rs. 949</span>
                </div>
                <div className="flex items-center justify-between text-stone-500">
                  <span>Standard Shipping</span>
                  <span className="text-emerald-600 font-bold uppercase">Free</span>
                </div>
                <div className="border-t border-stone-150 my-2.5 pt-2 flex items-center justify-between text-stone-900 font-bold text-xs uppercase cursor-pointer">
                  <span>Grand Total Paid</span>
                  <span>Rs. 8,547</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 8. SAVED ADDRESSES PAGE
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.SAVED_ADDRESSES) {
    return (
      <div id="saved-addresses-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('My Account > Saved Addresses')}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">{renderDashboardSidebar('addresses')}</div>

          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-105 pb-4">
              <h1 id="addresses-title" className="text-xl font-display font-semibold text-stone-900">Saved Addresses</h1>
              <p className="text-5xs text-stone-405 uppercase font-bold">Manage shipping vectors</p>
            </div>

            {/* Main Listing Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addresses.map((addr) => (
                <div key={addr.id} className="bg-white border border-stone-150 rounded-lg p-5 flex flex-col justify-between h-52 relative">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-3xs font-bold uppercase bg-stone-900 text-white px-2 py-0.5 rounded-sm">
                          {addr.label === 'Home' ? '🏠 Home' : addr.label === 'Office' ? '🏢 Office' : '📍 Other'}
                        </span>
                        {addr.isDefault && (
                          <span className="text-5xs uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full font-bold border border-amber-100">Default Courier</span>
                        )}
                      </div>
                    </div>

                    <h4 className="text-xs font-bold text-stone-905">{addr.name}</h4>
                    <p className="text-3xs text-stone-500 leading-relaxed font-sans mt-1.5">
                      {addr.address1}, {addr.address2 && `${addr.address2}, `}
                      {addr.city}, {addr.province} {addr.postalCode}
                    </p>
                    <span className="block text-4xs font-mono font-medium text-stone-400 mt-2">Tel: {addr.phone}</span>
                  </div>

                  <div className="border-t border-stone-100 pt-3.5 mt-4 flex items-center justify-between text-4xs uppercase tracking-wider font-bold">
                    <div className="flex gap-4 text-stone-500">
                      <button onClick={() => openEditAddress(addr)} className="hover:text-amber-700 cursor-pointer transition">Edit</button>
                      <button onClick={() => deleteAddress(addr.id)} className="hover:text-rose-600 text-rose-500 cursor-pointer transition">Delete</button>
                    </div>
                    {!addr.isDefault && (
                      <button onClick={() => toggleDefaultAddress(addr.id)} className="text-amber-700 hover:underline cursor-pointer transition font-sans">Set as Default</button>
                    )}
                  </div>
                </div>
              ))}

              {/* Add New Address Dashed Card */}
              <button
                onClick={openAddAddress}
                className="border-2 border-dashed border-stone-250 hover:border-amber-600 bg-white hover:bg-stone-50/50 rounded-lg p-6 flex flex-col items-center justify-center text-center h-52 cursor-pointer transition group"
              >
                <div className="h-10 w-10 rounded-full bg-stone-100 group-hover:bg-amber-50 text-stone-500 group-hover:text-amber-600 flex items-center justify-center transition mb-3">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="text-2xs uppercase tracking-widest font-bold text-stone-705 group-hover:text-amber-700">Add New Address</span>
                <p className="text-5xs text-stone-400 mt-1">Specify new parcel delivery coordinates across Pakistan.</p>
              </button>
            </div>

            {/* Inline / Modal Address Form container */}
            {isAddrFormOpen && (
              <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 max-w-xl animate-fade-in space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900 border-b border-stone-200 pb-2 mb-4">
                  {editingAddressId ? 'Edit Address' : 'Add New Address Location'}
                </h3>
                <form onSubmit={saveAddress} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Full Name</label>
                    <input type="text" value={addrName} onChange={e => setAddrName(e.target.value)} required className="w-full text-xs px-3 py-1.5 bg-white border border-stone-200 rounded outline-none h-8" />
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Phone Number</label>
                    <input type="text" value={addrPhone} onChange={e => setAddrPhone(e.target.value)} required className="w-full text-xs px-3 py-1.5 bg-white border border-stone-200 rounded outline-none h-8" />
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Label Classification</label>
                    <select value={addrLabel} onChange={e => setAddrLabel(e.target.value as any)} className="w-full text-neutral-800 text-xs px-2 py-1.5 bg-white border border-stone-200 rounded outline-none h-8">
                      <option value="Home">🏠 Home Location</option>
                      <option value="Office">🏢 Office Suite</option>
                      <option value="Other">📍 Other Location</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Address Line 1</label>
                    <input type="text" value={addr1} onChange={e => setAddr1(e.target.value)} required placeholder="House No., Street Name" className="w-full text-xs px-3 py-1.5 bg-white border border-stone-200 rounded outline-none h-8" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Address Line 2 (Optional)</label>
                    <input type="text" value={addr2} onChange={e => setAddr2(e.target.value)} placeholder="Area / Sector — optional" className="w-full text-xs px-3 py-1.5 bg-white border border-stone-200 rounded outline-none h-8" />
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">City</label>
                    <select value={addrCity} onChange={e => setAddrCity(e.target.value)} className="w-full text-neutral-800 text-xs px-2 py-1.5 bg-white border border-stone-200 rounded outline-none h-8">
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Multan">Multan</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Quetta">Quetta</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Province</label>
                    <select value={addrProvince} onChange={e => setAddrProvince(e.target.value)} className="w-full text-neutral-800 text-xs px-2 py-1.5 bg-white border border-stone-200 rounded outline-none h-8">
                      <option value="Punjab">Punjab</option>
                      <option value="Sindh">Sindh</option>
                      <option value="KPK">KPK</option>
                      <option value="Balochistan">Balochistan</option>
                      <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-4xs uppercase tracking-wider font-bold text-stone-700 mb-1 font-sans">Postal Code</label>
                    <input type="text" value={addrPostal} onChange={e => setAddrPostal(e.target.value)} placeholder="e.g. 54000" className="w-full text-xs px-3 py-1.5 bg-white border border-stone-200 rounded outline-none h-8" />
                  </div>
                  <div className="flex items-center gap-1.5 pt-5">
                    <input type="checkbox" id="default-chk" checked={addrIsDefault} onChange={e => setAddrIsDefault(e.target.checked)} className="rounded text-amber-600 border-stone-300 pointer cursor-pointer" />
                    <label htmlFor="default-chk" className="text-4xs text-stone-605 font-medium cursor-pointer">Set as Address Default</label>
                  </div>

                  <div className="sm:col-span-2 pt-2 flex gap-2">
                    <button type="submit" className="px-5 py-2 bg-stone-900 text-white hover:bg-amber-700 font-bold text-4xs uppercase tracking-widest cursor-pointer rounded-sm">Save Address</button>
                    <button type="button" onClick={() => setIsAddrFormOpen(false)} className="px-5 py-2 border border-stone-250 text-stone-700 hover:bg-stone-100 font-bold text-4xs uppercase tracking-widest cursor-pointer rounded-sm">Cancel</button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 9. WISHLIST VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.WISHLIST) {
    const activeWishlist = wishlist.length > 0 ? wishlist : products.slice(8, 15); // Fallback mock items as requested by prompt (7 items)

    return (
      <div id="wishlist-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('My Account > Wishlist')}

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-stone-150 pb-5 mb-10">
          <h1 id="wishlist-title" className="text-xl md:text-2xl font-display font-semibold text-stone-900">
            My Wishlist ({activeWishlist.length} Items)
          </h1>
          <p className="text-5xs text-stone-500 uppercase font-bold">Your favorite garments cataloged</p>
        </div>

        {activeWishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {activeWishlist.map((item) => (
              <div key={item.id} className="relative bg-white border border-stone-150 rounded-lg overflow-hidden flex flex-col group shadow-2xs">
                
                {/* Remove button (X) icon at top-right */}
                <button
                  onClick={() => onRemoveFromWishlist(item)}
                  className="absolute top-3 right-3 z-10 w-7 h-7 bg-white/90 hover:bg-rose-50 rounded-full text-stone-500 hover:text-rose-600 flex items-center justify-center border border-stone-100 cursor-pointer shadow-xs transition"
                  title="Remove from wishlist"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>

                {/* Product Thumbnail with hover */}
                <div className="relative aspect-[3/4] overflow-hidden bg-stone-50">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-700" referrerPolicy="no-referrer" />
                </div>

                {/* Info and button */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-5xs uppercase tracking-widest text-[#C5A880] block font-bold mb-1">{item.category} / {item.subCategory}</span>
                    <h3 className="text-xs font-semibold text-stone-850 line-clamp-1 mb-1">{item.name}</h3>
                    <strong className="text-2xs text-stone-900 font-bold font-sans">Rs. {item.price.toLocaleString()}</strong>
                  </div>

                  <div className="pt-4 border-t border-stone-100 mt-4 flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        onAddToCart(item, item.sizes[0] || 'M', item.colors[0] || 'White');
                        onRemoveFromWishlist(item);
                      }}
                      className="flex-1 h-8 bg-stone-900 hover:bg-amber-700 text-white text-3xs font-bold uppercase tracking-wider rounded-sm flex items-center justify-center gap-1 cursor-pointer transition"
                    >
                      <ShoppingBag className="h-3 w-3" />
                      Move to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 max-w-sm mx-auto">
            <Heart className="h-10 w-10 text-stone-300 mx-auto mb-4" />
            <h3 className="text-xs font-bold text-stone-750 uppercase tracking-widest">Your wishlist is empty</h3>
            <p className="text-3xs text-stone-500 mt-1.5 mb-6">Start adding premium garments and lightweight lawns you love!</p>
            <button
              onClick={() => handleNav(ScreenId.SHOP)}
              className="px-6 py-2.5 bg-stone-900 text-white hover:bg-amber-700 font-bold text-3xs uppercase tracking-widest rounded-sm transition cursor-pointer"
            >
              Browse Shop Collection
            </button>
          </div>
        )}
      </div>
    );
  }

  return null;
}
