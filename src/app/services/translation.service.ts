import { Injectable, inject, signal } from '@angular/core';
import { ThemeService, Lang } from './theme.service';

const en = {
  // Navbar
  'nav.home': 'Home',
  'nav.bookings': 'My Bookings',
  'nav.admin': 'Admin',
  'nav.login': 'Log In',
  'nav.register': 'Get Started',
  'nav.logout': 'Logout',
  'nav.greeting': 'Hi,',
  'nav.hello': 'Hello',

  // Home
  'home.badge': 'Premium Services',
  'home.title.p1': 'Professional home services,',
  'home.title.p2': 'on demand',
  'home.subtitle': 'Experience the new standard in home care. Verified professionals, transparent pricing, and instant booking.',
  'home.loading': 'Finding best professionals...',
  'home.book_now': 'Book Now',
  'home.duration': 'Duration',
  'home.starting_at': 'Starting at',

  // Footer
  'footer.rights': 'All rights reserved.',
  'footer.terms': 'Terms',
  'footer.privacy': 'Privacy',

  // Auth
  'auth.welcome': 'Welcome Back',
  'auth.signin_prompt': 'Sign in to your account',
  'auth.email': 'Email',
  'auth.password': 'Password',
  'auth.signin_btn': 'Sign In',
  'auth.no_account': "Don't have an account?",
  'auth.register_link': 'Register',
  
  // Register
  'reg.title': 'Create Account',
  'reg.subtitle': 'Join us today!',
  'reg.fname': 'First Name',
  'reg.lname': 'Last Name',
  'reg.username': 'Username',
  'reg.conf_password': 'Confirm Password',
  'reg.btn': 'Register',
  'reg.have_account': 'Already have an account?',
  'reg.signin': 'Sign in',

  // My Bookings
  'booking.title': 'My Appointments',
  'booking.subtitle': 'Manage your scheduled services and history',
  'booking.no_bookings': 'No Bookings Found',
  'booking.browse': 'Browse Services',
  'booking.date': 'Date',
  'booking.time': 'Time',
  'booking.notes': 'Notes:',
  'booking.contact': 'Contact Support',
  'booking.cancel': 'Cancel Booking',
  'booking.cancel_confirm': 'Are you sure you want to cancel this booking?',
  'booking.status.pending': 'Pending',
  'booking.status.confirmed': 'Confirmed',
  'booking.status.cancelled': 'Cancelled',
  // Profile
  'profile.title': 'Profile',
  'profile.subtitle': 'Manage your personal information',
  'profile.username': 'Username',
  'profile.email': 'Email',
  'profile.roles': 'Roles',
};

const ar = {
  // Navbar
  'nav.home': 'الرئيسية',
  'nav.bookings': 'حجوزاتي',
  'nav.admin': 'الإدارة',
  'nav.login': 'تسجيل الدخول',
  'nav.register': 'ابـدأ الآن',
  'nav.logout': 'خروج',
  'nav.greeting': 'مرحباً،',
  'nav.hello': 'مرحباً',

  // Home
  'home.badge': 'خدمات مميزة',
  'home.title.p1': 'خدمات منزلية احترافية',
  'home.title.p2': 'عند الطلب',
  'home.subtitle': 'جرب المعيار الجديد في الرعاية المنزلية. محترفون موثوقون، أسعار شفافة، وحجز فوري.',
  'home.loading': 'جاري البحث عن أفضل المحترفين...',
  'home.book_now': 'احجز الآن',
  'home.duration': 'المدة',
  'home.starting_at': 'يبدأ من',

  // Footer
  'footer.rights': 'جميع الحقوق محفوظة.',
  'footer.terms': 'الشروط',
  'footer.privacy': 'الخصوصية',
  
  // Auth
  'auth.welcome': 'أهلاً بعودتك',
  'auth.signin_prompt': 'سجل الدخول إلى حسابك',
  'auth.email': 'البريد الإلكتروني',
  'auth.password': 'كلمة المرور',
  'auth.signin_btn': 'دخول',
  'auth.no_account': "ليس لديك حساب؟",
  'auth.register_link': 'سجل الآن',

  // Register
  'reg.title': 'إنشاء حساب',
  'reg.subtitle': 'انضم إلينا اليوم!',
  'reg.fname': 'الاسم الأول',
  'reg.lname': 'الاسم الأخير',
  'reg.username': 'اسم المستخدم',
  'reg.conf_password': 'تأكيد كلمة المرور',
  'reg.btn': 'تسجيل',
  'reg.have_account': 'لديك حساب بالفعل؟',
  'reg.signin': 'دخول',

  // My Bookings
  'booking.title': 'مواعيدي',
  'booking.subtitle': 'إدارة الخدمات المحجوزة والسجل',
  'booking.no_bookings': 'لا توجد حجوزات',
  'booking.browse': 'تصفح الخدمات',
  'booking.date': 'التاريخ',
  'booking.time': 'الوقت',
  'booking.notes': 'ملاحظات:',
  'booking.contact': 'تواصل مع الدعم',
  'booking.cancel': 'إلغاء الحجز',
  'booking.cancel_confirm': 'هل أنت متأكد أنك تريد إلغاء هذا الحجز؟',
  'booking.status.pending': 'قيد الانتظار',
  'booking.status.confirmed': 'مؤكد',
  'booking.status.cancelled': 'ملغي',
  // Profile
  'profile.title': 'الملف الشخصي',
  'profile.subtitle': 'إدارة معلوماتك الشخصية',
  'profile.username': 'اسم المستخدم',
  'profile.email': 'البريد الإلكتروني',
  'profile.roles': 'الأدوار',
};

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  themeService = inject(ThemeService);

  get(key: string): string {
    const lang = this.themeService.lang();
    const dict = lang === 'ar' ? ar : en;
    return (dict as any)[key] || key;
  }
}
