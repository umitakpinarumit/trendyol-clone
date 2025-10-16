'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, User, Phone } from 'lucide-react';
import Header from '@/components/Header';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Giriş/Kayıt işlemi burada yapılacak
    console.log('Form gönderildi:', formData);
    alert(isLogin ? 'Giriş yapıldı!' : 'Kayıt olundu!');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Tab Başlıkları */}
            <div className="flex border-b">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-4 font-medium transition-colors ${
                  isLogin
                    ? 'text-[#f27a1a] border-b-2 border-[#f27a1a]'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Giriş Yap
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-4 font-medium transition-colors ${
                  !isLogin
                    ? 'text-[#f27a1a] border-b-2 border-[#f27a1a]'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Kayıt Ol
              </button>
            </div>

            {/* Form */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ad Soyad
                      </label>
                      <div className="relative">
                        <User size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f27a1a] focus:border-transparent"
                          placeholder="Adınız Soyadınız"
                          required={!isLogin}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Telefon
                      </label>
                      <div className="relative">
                        <Phone size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f27a1a] focus:border-transparent"
                          placeholder="0555 555 55 55"
                          required={!isLogin}
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-posta
                  </label>
                  <div className="relative">
                    <Mail size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f27a1a] focus:border-transparent"
                      placeholder="ornek@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Şifre
                  </label>
                  <div className="relative">
                    <Lock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f27a1a] focus:border-transparent"
                      placeholder="••••••••"
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                {isLogin && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-gray-600">Beni Hatırla</span>
                    </label>
                    <a href="#" className="text-[#f27a1a] hover:underline">
                      Şifremi Unuttum
                    </a>
                  </div>
                )}

                {!isLogin && (
                  <div className="text-xs text-gray-600">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" required />
                      <span>
                        <a href="#" className="text-[#f27a1a] hover:underline">
                          Kullanım Koşulları
                        </a>
                        'nı ve{' '}
                        <a href="#" className="text-[#f27a1a] hover:underline">
                          Gizlilik Politikası
                        </a>
                        'nı okudum, kabul ediyorum.
                      </span>
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f27a1a] text-white py-3 rounded-lg font-medium hover:bg-[#e06910] transition-colors"
                >
                  {isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
                </button>

                {isLogin && (
                  <div className="text-center text-sm text-gray-600">
                    Hesabınız yok mu?{' '}
                    <button
                      type="button"
                      onClick={() => setIsLogin(false)}
                      className="text-[#f27a1a] hover:underline font-medium"
                    >
                      Kayıt Ol
                    </button>
                  </div>
                )}
              </form>

              <div className="mt-6 pt-6 border-t">
                <p className="text-center text-sm text-gray-600 mb-4">
                  veya sosyal medya ile
                </p>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google ile Devam Et
                  </button>
                  <button className="w-full flex items-center justify-center gap-3 py-3 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook ile Devam Et
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link href="/mobilya" className="text-sm text-gray-600 hover:text-[#f27a1a]">
              ← Alışverişe Dön
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

