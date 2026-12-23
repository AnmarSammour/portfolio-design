/**
 * Standardized project data schema for easy ongoing additions.
 *
 * Required / standard fields for each project:
 * - id: string (unique slug, e.g. "my-app-ui")
 * - title: { en: string, ar: string }
 * - description: { en: string, ar: string }
 * - category: string[] (one or more of: "logos" | "branding" | "print" | "social" | "icons" | "ui")
 * - subCategory: "diploma" | "personal"
 * - image: string (primary cover image path relative to /images/)
 * - images: string[] (gallery images; first item matches `image`)
 * - link: string (internal route like "/portfolio/<id>" or external URL like Figma/Behance)
 * - featuredOnHome: boolean (Home page displays exactly 3: 2 Graphic Design + 1 UI/UX)
 */
const createScreenSection = (title, titleAr, screens) => ({
    title: { en: title, ar: titleAr },
    screens: screens.map(([screenTitle, screenTitleAr, image]) => ({
        title: { en: screenTitle, ar: screenTitleAr },
        image: { en: image, ar: image }
    }))
});

const createLocalizedScreenSection = (title, titleAr, screens) => ({
    title: { en: title, ar: titleAr },
    screens: screens.map(([screenTitle, screenTitleAr, imageEn, imageAr]) => ({
        title: { en: screenTitle, ar: screenTitleAr },
        image: { en: imageEn, ar: imageAr }
    }))
});

export const projects = [
    {
        "id": "c2c-app",
        "title": {
            "en": "Challenge to Change — Mobile App",
            "ar": "تطبيق تحدي التغيير"
        },
        "description": {
            "en": "A bilingual mobile app experience for Challenge to Change, connecting women with mentorship, programs, stories, and ways to get involved.",
            "ar": "تجربة تطبيق جوال ثنائية اللغة لمبادرة تحدي التغيير، تربط النساء بالإرشاد والبرامج والقصص وطرق المشاركة."
        },
        "category": ["ui"],
        "subCategory": "personal",
        "image": "ui/c2c/challenge_to_change_four_screen_soft_landscape.png",
        "coverImages": {
            "en": "ui/c2c/challenge_to_change_four_screen_soft_landscape.png",
            "ar": "ui/c2c/challenge_to_change_four_screen_soft_landscape.png"
        },
        "images": [
            "ui/c2c/challenge_to_change_four_screen_soft_landscape.png"
        ],
        "link": "/portfolio/c2c-app",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "screen-gallery",
        "cropScreenImages": true,
        "screenSections": [
            {
                "title": { "en": "Welcome & Onboarding", "ar": "الترحيب والتعريف بالتطبيق" },
                "screens": [
                    {
                        "title": { "en": "Splash Screen", "ar": "شاشة البداية" },
                        "image": {
                            "en": "c2c/01 Splash (EN).png",
                            "ar": "c2c/01 Splash (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Onboarding — Mentorship", "ar": "التعريف — الإرشاد" },
                        "image": {
                            "en": "c2c/02 Onboarding 1 (EN).png",
                            "ar": "c2c/02 Onboarding 1 (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Onboarding — Programs", "ar": "التعريف — البرامج" },
                        "image": {
                            "en": "c2c/03 Onboarding 2 (EN).png",
                            "ar": "c2c/03 Onboarding 2 (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Onboarding — Community", "ar": "التعريف — المجتمع" },
                        "image": {
                            "en": "c2c/04 Onboarding 3 (EN).png",
                            "ar": "c2c/04 Onboarding 3 (AR).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Programs", "ar": "البرامج" },
                "screens": [
                    {
                        "title": { "en": "Programs", "ar": "البرامج" },
                        "image": {
                            "en": "c2c/06 Programs (EN).png",
                            "ar": "c2c/06 Programs (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Program Details", "ar": "تفاصيل البرنامج" },
                        "image": {
                            "en": "c2c/07 Program Detail (EN).png",
                            "ar": "c2c/07 Program Detail (AR).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Home", "ar": "الرئيسية" },
                "screens": [
                    {
                        "title": { "en": "Home", "ar": "الرئيسية" },
                        "languages": ["en"],
                        "image": {
                            "en": "c2c/05 Home (EN).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Stories", "ar": "القصص" },
                "screens": [
                    {
                        "title": { "en": "Community Stories", "ar": "قصص المجتمع" },
                        "image": {
                            "en": "c2c/08 Stories (EN).png",
                            "ar": "c2c/08 Stories (AR).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Get Involved", "ar": "ساهمي معنا" },
                "screens": [
                    {
                        "title": { "en": "Donate & Volunteer", "ar": "التبرع والتطوع" },
                        "image": {
                            "en": "c2c/09 Donate & Volunteer (EN).png",
                            "ar": "c2c/09 Donate & Volunteer (AR).png"
                        }
                    }
                ]
            }
        ],
        "featured": false
    },
    {
        "id": "learn-ui",
        "title": {
            "en": "Learn UI — E-Learning App",
            "ar": "تطبيق Learn UI للتعلّم الإلكتروني"
        },
        "description": {
            "en": "An educational app interface designed to help learners browse courses, track progress, and study seamlessly with clear visual hierarchy.",
            "ar": "تصميم واجهة تطبيق تعليمي يتيح للمتعلمين تصفّح الدورات ومتابعة التقدّم والدراسة بسهولة عبر تسلسل بصري واضح وتجربة استخدام سلسة."
        },
        "category": ["ui"],
        "subCategory": "personal",
        "image": "ui/learn-ui.png",
        "images": [
            "ui/learn-ui.png"
        ],
        "link": "/portfolio/learn-ui",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "standard",
        "featured": true
    },
    {
        "id": "s-ui-design",
        "title": {
            "en": "S.UI — Mobile App Interface",
            "ar": "تطبيق S.UI — تصميم واجهات جوال"
        },
        "description": {
            "en": "A modern mobile application interface focused on clean navigation, intuitive user flows, and a comfortable visual experience across screens.",
            "ar": "تصميم واجهة تطبيق جوال عصري يركّز على بساطة التنقّل وتدفّق المستخدم الواضح وتجربة بصرية مريحة وسلسة عبر مختلف الشاشات."
        },
        "category": ["ui"],
        "subCategory": "personal",
        "image": "ui/s.ui.jpeg",
        "images": [
            "ui/s.ui.jpeg"
        ],
        "link": "/portfolio/s-ui-design",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "standard",
        "featured": true
    },
    {
        "id": "nightshift-app",
        "title": {
            "en": "Nightshift — Deep Work App",
            "ar": "Nightshift — تطبيق التركيز والعمل العميق"
        },
        "description": {
            "en": "A night-themed productivity app that helps users find their best focus hours, build a steady work rhythm, and track their energy and sessions.",
            "ar": "تطبيق إنتاجية بطابع ليلي يساعد المستخدمين على اكتشاف أفضل أوقات التركيز، وبناء روتين عمل ثابت، ومتابعة طاقتهم وجلساتهم."
        },
        "category": ["ui"],
        "subCategory": "personal",
        "image": "ui/nightshift/nightshift_home_reference.png",
        "images": [
            "ui/nightshift/nightshift_home_reference.png",
            "ui/nightshift/nightshift_splash_screen.png",
            "ui/nightshift/nightshift_onboarding_screen.png",
            "ui/nightshift/nightshift_onboarding_2.png",
            "ui/nightshift/nightshift_onboarding_3.png",
            "ui/nightshift/nightshift_goal_selection.png",
            "ui/nightshift/nightshift_energy_checkin.png",
            "ui/nightshift/nightshift_focus_screen.png",
            "ui/nightshift/nightshift_capture_screen.png",
            "ui/nightshift/nightshift_session_summary.png",
            "ui/nightshift/nightshift_insights_screen.png",
            "ui/nightshift/nightshift_profile_settings.png"
        ],
        "link": "/portfolio/nightshift-app",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "screen-gallery",
        "screenSections": [
            createScreenSection("Welcome & Goals", "الترحيب والأهداف", [
                ["Splash Screen", "شاشة البداية", "ui/nightshift/nightshift_splash_screen.png"],
                ["Onboarding", "التعريف بالتطبيق", "ui/nightshift/nightshift_onboarding_screen.png"],
                ["Onboarding — Step 2", "التعريف بالتطبيق — الخطوة الثانية", "ui/nightshift/nightshift_onboarding_2.png"],
                ["Onboarding — Step 3", "التعريف بالتطبيق — الخطوة الثالثة", "ui/nightshift/nightshift_onboarding_3.png"],
                ["Choose Your Goals", "اختر أهدافك", "ui/nightshift/nightshift_goal_selection.png"]
            ]),
            createScreenSection("Focus & Sessions", "التركيز والجلسات", [
                ["Home", "الرئيسية", "ui/nightshift/nightshift_home_reference.png"],
                ["Energy Check-in", "تقييم الطاقة", "ui/nightshift/nightshift_energy_checkin.png"],
                ["Focus Session", "جلسة التركيز", "ui/nightshift/nightshift_focus_screen.png"],
                ["Capture a Thought", "تدوين فكرة", "ui/nightshift/nightshift_capture_screen.png"],
                ["Session Summary", "ملخص الجلسة", "ui/nightshift/nightshift_session_summary.png"]
            ]),
            createScreenSection("Insights & Profile", "الإحصاءات والملف الشخصي", [
                ["Insights", "الإحصاءات", "ui/nightshift/nightshift_insights_screen.png"],
                ["Profile & Settings", "الملف الشخصي والإعدادات", "ui/nightshift/nightshift_profile_settings.png"]
            ])
        ],
        "featured": false
    },
    {
        "id": "zarb-app",
        "title": {
            "en": "Zarb Palestine — Food Ordering App",
            "ar": "زرب فلسطين — تطبيق طلب الطعام"
        },
        "description": {
            "en": "A complete food ordering and table-booking experience for Zarb Palestine, from the welcome screen through menu browsing, checkout, and order tracking.",
            "ar": "تجربة متكاملة لطلب الطعام وحجز الطاولات في زرب فلسطين، تبدأ من شاشة الترحيب وتغطي تصفّح القائمة والدفع ومتابعة الطلب."
        },
        "category": ["ui"],
        "subCategory": "personal",
        "image": "ui/zarb/app_mockup_zarb_attractive.png",
        "coverImages": {
            "en": "ui/zarb/app_mockup_zarb_attractive.png",
            "ar": "ui/zarb/app_mockup_zarb_attractive.png"
        },
        "images": [
            "ui/zarb/01. Splash Screen (EN).png"
        ],
        "link": "/portfolio/zarb-app",
        "featuredOnHome": true,
        "displayType": "standard",
        "detailsType": "screen-gallery",
        "detailViews": [
            {
                "id": "app",
                "title": { "en": "Mobile App", "ar": "تطبيق الجوال" },
                "default": true,
                "screenSections": [
            {
                "title": { "en": "First Impression", "ar": "الانطباع الأول" },
                "hideTitle": true,
                "compact": true,
                "screens": [
                    {
                        "title": { "en": "Splash Screen", "ar": "شاشة البداية" },
                        "image": {
                            "en": "ui/zarb/01. Splash Screen (EN).png",
                            "ar": "ui/zarb/01. شاشة البداية (AR).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Account & Access", "ar": "الحساب وتسجيل الدخول" },
                "screens": [
                    {
                        "title": { "en": "Sign In & Guest Access", "ar": "تسجيل الدخول والدخول كزائر" },
                        "image": {
                            "en": "ui/zarb/02. Sign In & Guest (EN).png",
                            "ar": "ui/zarb/02. تسجيل الدخول والزائر (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Guest Order Alert", "ar": "تنبيه الطلب للزائر" },
                        "image": {
                            "en": "ui/zarb/03. Guest Order Alert (EN).png",
                            "ar": "ui/zarb/03. تنبيه الزائر للطلب (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Create Account", "ar": "إنشاء حساب جديد" },
                        "image": {
                            "en": "ui/zarb/06. Create Account (EN).png",
                            "ar": "ui/zarb/06. إنشاء حساب جديد (AR).png"
                        }
                    },
                    {
                        "title": { "en": "OTP Verification", "ar": "التحقق برمز OTP" },
                        "image": {
                            "en": "ui/zarb/07. OTP Verification (EN).png",
                            "ar": "ui/zarb/07. رمز التحقق OTP (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Reset Password", "ar": "استعادة كلمة المرور" },
                        "image": {
                            "en": "ui/zarb/08. Reset Password (EN).png",
                            "ar": "ui/zarb/08. استعادة كلمة المرور (AR).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Explore the Menu", "ar": "استكشاف القائمة" },
                "screens": [
                    {
                        "title": { "en": "Home & Menu", "ar": "الرئيسية والقائمة" },
                        "image": {
                            "en": "ui/zarb/04. Home & Menu (EN).png",
                            "ar": "ui/zarb/04. القائمة الرئيسية (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Dish Details", "ar": "تفاصيل الصنف" },
                        "image": {
                            "en": "ui/zarb/05. Dish Detail (EN).png",
                            "ar": "ui/zarb/05. تفاصيل الصنف (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Appetizers Menu", "ar": "قائمة المقبلات" },
                        "image": {
                            "en": "ui/zarb/15. Appetizers Full Menu (EN).png",
                            "ar": "ui/zarb/15. قسم المقبلات الكامل (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Drinks & Catering Trays", "ar": "المشروبات وصواني التقديم" },
                        "image": {
                            "en": "ui/zarb/19. Drinks & Catering Trays (EN).png",
                            "ar": "ui/zarb/19. المشروبات وصواني التقديم (AR).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Ordering & Delivery", "ar": "الطلب والتوصيل" },
                "screens": [
                    {
                        "title": { "en": "Shopping Cart", "ar": "سلة المشتريات" },
                        "image": {
                            "en": "ui/zarb/09. Shopping Cart (EN).png",
                            "ar": "ui/zarb/09. سلة المشتريات (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Checkout & Payment", "ar": "إتمام الطلب والدفع" },
                        "image": {
                            "en": "ui/zarb/10. Checkout & Payment (EN).png",
                            "ar": "ui/zarb/10. الدفع بـ 3 طرق (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Order Confirmation", "ar": "تأكيد الطلب" },
                        "image": {
                            "en": "ui/zarb/11. Order Confirmation (EN).png",
                            "ar": "ui/zarb/11. تأكيد الطلب والإيصال (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Order Tracking & History", "ar": "متابعة الطلب وسجل الطلبات" },
                        "image": {
                            "en": "ui/zarb/12. Order Tracking & History (EN).png",
                            "ar": "ui/zarb/12. تتبع الطلب وسجل الطلبات (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Order Rating", "ar": "تقييم الطلب" },
                        "image": {
                            "en": "ui/zarb/29. Order & Sofra Rating (EN).png",
                            "ar": "ui/zarb/29. تقييم الطلب وتجربة السفرة (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Modify or Cancel Order", "ar": "تعديل الطلب أو إلغاؤه" },
                        "image": {
                            "en": "ui/zarb/30. Modify or Cancel Order (EN).png",
                            "ar": "ui/zarb/30. تعديل أو إلغاء الطلب (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Offline & Error State", "ar": "حالة انقطاع الاتصال والخطأ" },
                        "image": {
                            "en": "ui/zarb/31. Offline & Error State (EN).png",
                            "ar": "ui/zarb/31. انقطاع الاتصال وحالة الخطأ (AR).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Profile", "ar": "الملف الشخصي" },
                "screens": [
                    {
                        "title": { "en": "Settings", "ar": "الإعدادات" },
                        "image": {
                            "en": "ui/zarb/20. Comprehensive Settings (EN).png",
                            "ar": "ui/zarb/20. الإعدادات الشاملة (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Profile & Favorites", "ar": "الملف الشخصي والمفضلة" },
                        "image": {
                            "en": "ui/zarb/21. Profile & Favorites (EN).png",
                            "ar": "ui/zarb/21. الملف الشخصي والمفضلة (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Saved Addresses", "ar": "العناوين المحفوظة" },
                        "image": {
                            "en": "ui/zarb/22. Saved Addresses (EN).png",
                            "ar": "ui/zarb/22. العناوين المحفوظة (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Saved Payment Methods", "ar": "طرق الدفع المحفوظة" },
                        "image": {
                            "en": "ui/zarb/23. Saved Payment Methods (EN).png",
                            "ar": "ui/zarb/23. طرق الدفع المحفوظة (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Notifications", "ar": "الإشعارات" },
                        "image": {
                            "en": "ui/zarb/27. Notifications Center (EN).png",
                            "ar": "ui/zarb/27. مركز الإشعارات (AR).png"
                        }
                    }
                ]
            },
            {
                "title": { "en": "Restaurant & Support", "ar": "المطعم والدعم" },
                "screens": [
                    {
                        "title": { "en": "Branches & Restaurant Info", "ar": "الفروع ومعلومات المطعم" },
                        "image": {
                            "en": "ui/zarb/24. Branches & Restaurant Info (EN).png",
                            "ar": "ui/zarb/24. الفروع ومعلومات المطعم (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Help, FAQ & Contact", "ar": "المساعدة والأسئلة الشائعة والتواصل" },
                        "image": {
                            "en": "ui/zarb/25. Help, FAQ & Contact (EN).png",
                            "ar": "ui/zarb/25. المساعدة والأسئلة الشائعة (AR).png"
                        }
                    },
                    {
                        "title": { "en": "Privacy & Terms", "ar": "الخصوصية والشروط والأحكام" },
                        "image": {
                            "en": "ui/zarb/26. Privacy Policy & Terms (EN).png",
                            "ar": "ui/zarb/26. الخصوصية والشروط والأحكام (AR).png"
                        }
                    }
                ]
            }
                ]
            },
            {
                "id": "web",
                "title": { "en": "Website", "ar": "الموقع الإلكتروني" },
                "screenSections": [
                    createLocalizedScreenSection("Website Experience", "تجربة الموقع الإلكتروني", [
                        ["Home & Ordering", "الصفحة الرئيسية والطلب", "ui/zarb/web/32. Web Home & Ordering (EN).png", "ui/zarb/web/32. موقع الويب الرئيسي (AR).png"],
                        ["Full Menu & Categories", "القائمة الكاملة والتصنيفات", "ui/zarb/web/33. Full Menu & Categories (EN).png", "ui/zarb/web/33. صفحة القائمة الكاملة (AR).png"],
                        ["Traditional Breakfast", "الفطور التراثي", "ui/zarb/web/34. Traditional Breakfast (EN).png", "ui/zarb/web/34. صفحة الفطور التراثي (AR).png"],
                        ["Sofra, Bookings & Pre-orders", "السفرة والحجوزات والتواصي", "ui/zarb/web/35. Sofra, Booking & Pre-Orders (EN).png", "ui/zarb/web/35. السفرات والحجوزات والتواصي (AR).png"],
                        ["Cart & Checkout", "السلة وإتمام الطلب", "ui/zarb/web/36. Cart & Checkout (EN).png", "ui/zarb/web/36. السلة وإتمام الطلب (AR).png"],
                        ["Mobile App Download", "تحميل تطبيق الجوال", "ui/zarb/web/37. Mobile App Download (EN).png", "ui/zarb/web/37. صفحة تطبيق الجوال (AR).png"],
                        ["Branches, Contact & Policies", "الفروع والتواصل والسياسات", "ui/zarb/web/38. Branches, Contact & Policies (EN).png", "ui/zarb/web/38. الفروع والتواصل والسياسات (AR).png"],
                        ["Dish Details", "تفاصيل الطبق", "ui/zarb/web/39. Web Dish Detail (EN).png", "ui/zarb/web/39. تفاصيل الطبق على الويب (AR).png"],
                        ["Order Tracking & History", "تتبع الطلب وسجل الطلبات", "ui/zarb/web/40. Web Order Tracking & History (EN).png", "ui/zarb/web/40. تتبع الطلب وسجل الطلبات (AR).png"]
                    ])
                ]
            },
            {
                "id": "dashboard",
                "title": { "en": "Dashboard", "ar": "لوحة التحكم" },
                "screenSections": [
                    createLocalizedScreenSection("Admin Dashboard", "لوحة تحكم الإدارة", [
                        ["Overview", "نظرة عامة", "ui/zarb/dashboard/41. Admin — Overview Dashboard (EN).png", "ui/zarb/dashboard/41. لوحة التحكم — النظرة العامة (AR).png"],
                        ["Orders & Fulfillment", "الطلبات وتجهيزها", "ui/zarb/dashboard/42. Admin — Orders & Fulfillment (EN).png", "ui/zarb/dashboard/42. لوحة التحكم — إدارة الطلبات (AR).png"],
                        ["Menu & Pricing", "القائمة والأسعار", "ui/zarb/dashboard/43. Admin — Menu & Pricing (EN).png", "ui/zarb/dashboard/43. لوحة التحكم — إدارة القائمة والأسعار (AR).png"],
                        ["Sofra Bookings & Pre-orders", "حجوزات السفرة والتواصي", "ui/zarb/dashboard/44. Admin — Sofra Bookings & Pre-Orders (EN).png", "ui/zarb/dashboard/44. لوحة التحكم — حجوزات السفرة والتواصي (AR).png"],
                        ["Customers & Settings", "العملاء والإعدادات", "ui/zarb/dashboard/45. Admin — Customers & Settings (EN).png", "ui/zarb/dashboard/45. لوحة التحكم — العملاء والإعدادات (AR).png"]
                    ])
                ]
            }
        ],
        "featured": false
    },
    {
        "id": "wintoo-redesign",
        "title": {
            "en": "WinToo Website Redesign",
            "ar": "إعادة تصميم موقع WinToo"
        },
        "description": {
            "en": "A diploma project redesigning the WinToo online shopping website. The concept presents the store's app experience, product features, and key benefits through a clearer landing page and supporting mobile mockups.",
            "ar": "مشروع دبلومة لإعادة تصميم موقع WinToo للتسوّق الإلكتروني. يقدّم التصوّر تجربة التطبيق ومميزاته وفوائده عبر صفحة رئيسية أوضح ونماذج عرض لتصميم الجوال."
        },
        "category": ["ui"],
        "subCategory": "diploma",
        "image": "ui/diploma-projects/redesign-wintoo/showcase/mockup-wintoo 1.jpg",
        "images": [
            "ui/diploma-projects/redesign-wintoo/showcase/mockup-wintoo 1.jpg"
        ],
        "link": "/portfolio/wintoo-redesign",
        "sourceLink": "https://wintoo.me/",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "screen-gallery",
        "detailViews": [
            {
                "id": "mockups",
                "title": { "en": "Mockups", "ar": "موك أب" },
                "default": true,
                "screenSections": [
                    createScreenSection("Mobile App Mockups", "نماذج عرض التطبيق", [
                        ["App Mockup 1", "نموذج التطبيق 1", "ui/diploma-projects/redesign-wintoo/showcase/mockup-wintoo 1.jpg"],
                        ["App Mockup 2", "نموذج التطبيق 2", "ui/diploma-projects/redesign-wintoo/showcase/mockup-wintoo 2.jpg"],
                        ["App Mockup 3", "نموذج التطبيق 3", "ui/diploma-projects/redesign-wintoo/showcase/mockup-wintoo 3.jpg"]
                    ])
                ]
            },
            {
                "id": "wireframes",
                "title": { "en": "Wireframes", "ar": "المخططات الهيكلية" },
                "screenSections": [
                    createScreenSection("Website Wireframes", "المخططات الهيكلية للموقع", [
                        ["WinToo Website Wireframes", "المخططات الهيكلية لموقع WinToo", "ui/diploma-projects/redesign-wintoo/wireframes/wireframes.png"]
                    ])
                ]
            },
            {
                "id": "ui",
                "title": { "en": "UI", "ar": "واجهة المستخدم" },
                "screenSections": [
                    createScreenSection("Website UI", "واجهة الموقع", [
                        ["WinToo Website UI", "واجهة موقع WinToo", "ui/diploma-projects/redesign-wintoo/redesign wintoo.png"]
                    ])
                ]
            }
        ],
        "detailViewButtonsBelow": true,
        "featured": false
    },
    {
        "id": "showcase-app-design",
        "title": {
            "en": "Wireframes",
            "ar": "المخططات الهيكلية"
        },
        "description": {
            "en": "A collection of mobile app wireframes exploring splash, onboarding, sign-in, account creation, verification, and password recovery flows.",
            "ar": "مجموعة مخططات هيكلية لواجهات تطبيق جوال، تستعرض شاشات البداية والتعريف بالتطبيق وتسجيل الدخول وإنشاء الحساب والتحقق واستعادة كلمة المرور."
        },
        "category": ["ui"],
        "subCategory": "diploma",
        "image": "ui/diploma-projects/wireframes-app-design/splash screen.png",
        "images": [
            "ui/diploma-projects/wireframes-app-design/splash screen.png"
        ],
        "link": "/portfolio/showcase-app-design",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "screen-gallery",
        "screenSections": [
            createScreenSection("Splash & Onboarding Wireframes", "مخططات شاشات البداية والتعريف", [
                ["Splash Screen", "شاشة البداية", "ui/diploma-projects/wireframes-app-design/splash screen.png"],
                ["Splash Screen Variation", "نسخة أخرى من شاشة البداية", "ui/diploma-projects/wireframes-app-design/splash screen-1.png"],
                ["Onboarding Screens", "شاشات التعريف بالتطبيق", "ui/diploma-projects/wireframes-app-design/Onboarding  Screens.png"],
                ["Onboarding Screens — Variation 1", "شاشات التعريف — النسخة 1", "ui/diploma-projects/wireframes-app-design/Onboarding  Screens-1.png"],
                ["Onboarding Screens — Variation 2", "شاشات التعريف — النسخة 2", "ui/diploma-projects/wireframes-app-design/Onboarding  Screens 2.png"],
                ["Onboarding Screens — Variation 3", "شاشات التعريف — النسخة 3", "ui/diploma-projects/wireframes-app-design/Onboarding  Screens 3.png"],
                ["Onboarding Screens — Variation 4", "شاشات التعريف — النسخة 4", "ui/diploma-projects/wireframes-app-design/Onboarding  Screens 4.png"],
                ["Onboarding Screens — Variation 5", "شاشات التعريف — النسخة 5", "ui/diploma-projects/wireframes-app-design/Onboarding  Screens 5.png"]
            ]),
            createScreenSection("Account Access Wireframes", "مخططات تدفق الحساب", [
                ["Sign In", "تسجيل الدخول", "ui/diploma-projects/wireframes-app-design/log in.png"],
                ["Sign In — Variation", "تسجيل الدخول — نسخة أخرى", "ui/diploma-projects/wireframes-app-design/log in-1.png"],
                ["Sign Up", "إنشاء حساب", "ui/diploma-projects/wireframes-app-design/sign up.png"],
                ["Sign Up — Variation", "إنشاء حساب — نسخة أخرى", "ui/diploma-projects/wireframes-app-design/sign up-1.png"],
                ["Forgot Password", "نسيت كلمة المرور", "ui/diploma-projects/wireframes-app-design/Forgot Password Screen.png"],
                ["Forgot Password — Variation", "نسيت كلمة المرور — نسخة أخرى", "ui/diploma-projects/wireframes-app-design/Forgot Password Screen-1.png"],
                ["New Password", "كلمة مرور جديدة", "ui/diploma-projects/wireframes-app-design/New Password Screen.png"],
                ["New Password — Variation", "كلمة مرور جديدة — نسخة أخرى", "ui/diploma-projects/wireframes-app-design/New Password Screen-1.png"],
                ["OTP Verification", "التحقق برمز OTP", "ui/diploma-projects/wireframes-app-design/otp.png"],
                ["OTP Verification — Variation 1", "التحقق برمز OTP — النسخة 1", "ui/diploma-projects/wireframes-app-design/otp-1.png"],
                ["OTP Verification — Variation 2", "التحقق برمز OTP — النسخة 2", "ui/diploma-projects/wireframes-app-design/otp-2.png"],
                ["OTP Verification — Variation 3", "التحقق برمز OTP — النسخة 3", "ui/diploma-projects/wireframes-app-design/otp-3.png"]
            ])
        ],
        "featured": false
    },
    {
        "id": "signin-screen-concepts",
        "title": {
            "en": "Sign-in & Account Access Concepts",
            "ar": "تصاميم تسجيل الدخول والحساب"
        },
        "description": {
            "en": "A diploma collection exploring separate mobile and web sign-in concepts. It includes login, account creation, OTP verification, and password recovery screens across several visual directions.",
            "ar": "مجموعة من مشاريع الدبلومة لاستكشاف تصاميم تسجيل الدخول للجوال والويب، وتشمل الدخول وإنشاء الحساب والتحقق برمز OTP واستعادة كلمة المرور بأساليب بصرية متنوعة."
        },
        "category": ["ui"],
        "subCategory": "diploma",
        "image": "ui/diploma-projects/signin-screen/1/log in 1.png",
        "images": [
            "ui/diploma-projects/signin-screen/1/log in 1.png"
        ],
        "link": "/portfolio/signin-screen-concepts",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "screen-gallery",
        "screenSections": [
            createScreenSection("Sign-in Concept 1", "تصميم تسجيل الدخول 1", [
                ["Login Screen 1", "شاشة الدخول 1", "ui/diploma-projects/signin-screen/1/log in 1.png"],
                ["Login Screen 2", "شاشة الدخول 2", "ui/diploma-projects/signin-screen/1/log in 2.png"],
                ["Login Screen 3", "شاشة الدخول 3", "ui/diploma-projects/signin-screen/1/log in 3.png"],
                ["Login Screen 4", "شاشة الدخول 4", "ui/diploma-projects/signin-screen/1/log in 4.png"]
            ]),
            createScreenSection("Sign-in Concept 2", "تصميم تسجيل الدخول 2", [
                ["Login", "تسجيل الدخول", "ui/diploma-projects/signin-screen/2/log in.png"],
                ["Sign Up", "إنشاء حساب", "ui/diploma-projects/signin-screen/2/sign up.png"],
                ["Forgot Password", "نسيت كلمة المرور", "ui/diploma-projects/signin-screen/2/Forgot Password Screen.png"],
                ["OTP Verification", "التحقق برمز OTP", "ui/diploma-projects/signin-screen/2/OTP.png"],
                ["New Password", "كلمة مرور جديدة", "ui/diploma-projects/signin-screen/2/New Password Screen.png"]
            ]),
            createScreenSection("Sign-in Concept 3", "تصميم تسجيل الدخول 3", [
                ["Login", "تسجيل الدخول", "ui/diploma-projects/signin-screen/3/log in.png"],
                ["Sign Up", "إنشاء حساب", "ui/diploma-projects/signin-screen/3/sign up.png"],
                ["Forgot Password", "نسيت كلمة المرور", "ui/diploma-projects/signin-screen/3/Forgot Password.png"],
                ["OTP Verification", "التحقق برمز OTP", "ui/diploma-projects/signin-screen/3/otp.png"],
                ["New Password", "كلمة مرور جديدة", "ui/diploma-projects/signin-screen/3/New Password.png"]
            ]),
            createScreenSection("Web Sign-in", "تسجيل الدخول للويب", [
                ["Web Login", "دخول الويب", "ui/diploma-projects/signin-screen/wep-sigin-screen/log in.png"],
                ["Web Login — Color", "دخول الويب — نسخة ملونة", "ui/diploma-projects/signin-screen/wep-sigin-screen/log in color.png"],
                ["Web Sign Up", "إنشاء حساب للويب", "ui/diploma-projects/signin-screen/wep-sigin-screen/sign up.png"],
                ["Web Sign Up — Color", "إنشاء حساب للويب — نسخة ملونة", "ui/diploma-projects/signin-screen/wep-sigin-screen/sign up color.png"]
            ])
        ],
        "featured": false
    },
    {
        "id": "splash-screen-concepts",
        "title": {
            "en": "Splash Screen Concepts",
            "ar": "تصاميم شاشات البداية"
        },
        "description": {
            "en": "A diploma collection of splash and welcome-screen concepts, exploring how visual identity and onboarding introduce a mobile app.",
            "ar": "مجموعة من تصاميم شاشات البداية والترحيب ضمن الدبلومة، تستكشف تقديم التطبيق من خلال الهوية البصرية وتجربة التعريف بالمستخدم."
        },
        "category": ["ui"],
        "subCategory": "diploma",
        "image": "ui/diploma-projects/splash-screen/splash screen 1.png",
        "images": [
            "ui/diploma-projects/splash-screen/splash screen 1.png"
        ],
        "link": "/portfolio/splash-screen-concepts",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "screen-gallery",
        "detailViews": [
            {
                "id": "splash",
                "title": { "en": "Splash Screens", "ar": "شاشات البداية" },
                "default": true,
                "screenSections": [
                    createScreenSection("Splash Screen Designs", "تصاميم شاشات البداية", [
                        ["Splash Screen Concept 1", "تصميم شاشة البداية 1", "ui/diploma-projects/splash-screen/splash screen 1.png"],
                        ["Splash Screen Concept 2", "تصميم شاشة البداية 2", "ui/diploma-projects/splash-screen/splash screen 2.png"],
                        ["Splash Screen Concept 3", "تصميم شاشة البداية 3", "ui/diploma-projects/splash-screen/splash screen 3.png"],
                        ["Splash Screen Concept 4", "تصميم شاشة البداية 4", "ui/diploma-projects/splash-screen/splash screen 4.png"],
                        ["Splash Screen Concept 5", "تصميم شاشة البداية 5", "ui/diploma-projects/splash-screen/splash screen 5.png"],
                        ["Splash Screen Concept 6", "تصميم شاشة البداية 6", "ui/diploma-projects/splash-screen/splash screen 6.png"]
                    ])
                ]
            },
            {
                "id": "welcome",
                "title": { "en": "Welcome & Onboarding", "ar": "شاشات الترحيب والتعريف" },
                "screenSections": [
                    createScreenSection("Onboarding Concept 1", "تصميم التعريف بالتطبيق 1", [
                        ["Welcome Screen 1", "شاشة الترحيب 1", "ui/diploma-projects/welcome-screens/1/onboarding1.png"],
                        ["Welcome Screen 2", "شاشة الترحيب 2", "ui/diploma-projects/welcome-screens/1/onboarding2.png"],
                        ["Welcome Screen 3", "شاشة الترحيب 3", "ui/diploma-projects/welcome-screens/1/onboarding3.png"]
                    ]),
                    createScreenSection("Onboarding Concept 2", "تصميم التعريف بالتطبيق 2", [
                        ["Welcome Screen 1", "شاشة الترحيب 1", "ui/diploma-projects/welcome-screens/2/onboarding1.png"],
                        ["Welcome Screen 2", "شاشة الترحيب 2", "ui/diploma-projects/welcome-screens/2/onboarding2.png"],
                        ["Welcome Screen 3", "شاشة الترحيب 3", "ui/diploma-projects/welcome-screens/2/onboarding3.png"]
                    ])
                ]
            }
        ],
        "featured": false
    },
    {
        "id": "ice-logo",
        "title": {
            "en": "Ice Logo & Branding",
            "ar": "شعار وهوية Ice"
        },
        "description": {
            "en": "Modern logo design and comprehensive visual identity guidelines crafted for the Ice brand.",
            "ar": "تصميم شعار عصري ودليل هوية بصرية متكامل يعكس طابع علامة Ice."
        },
        "category": ["branding", "logos"],
        "subCategory": "diploma",
        "image": "logo/ice/ice-logo.png",
        "images": [
            "logo/ice/ice-logo.png",
            "logo/ice/ice-guideline.png"
        ],
        "link": "/portfolio/ice-logo",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "guideline",
        "featured": true
    },
    {
        "id": "chat-social",
        "title": {
            "en": "Social Media Chat",
            "ar": "محادثات التواصل الاجتماعي"
        },
        "description": {
            "en": "Social media campaign designs.",
            "ar": "تصاميم حملات التواصل الاجتماعي."
        },
        "category": ["social"],
        "subCategory": "diploma",
        "image": "chat/chat.png",
        "imageFit": "contain",
        "images": [
            "chat/chat.png",
            "chat/chat-apple.png",
            "chat/chat-blue.png",
            "chat/chat-grape.png",
            "chat/chat-lemon.png",
            "chat/chat-orange.png",
            "chat/chat-strawberry.png",
            "chat/chat-zero.png"
        ],
        "link": "/portfolio/chat-social",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "showcase",
        "featured": false
    },
    {
        "id": "terraforge-branding",
        "title": {
            "en": "Terraforge",
            "ar": "Terraforge"
        },
        "description": {
            "en": "Comprehensive industrial branding for Terraforge. Includes logo, stationery, and marketing materials.",
            "ar": "هوية صناعية شاملة لـ Terraforge. تشمل الشعار، القرطاسية، والمواد التسويقية."
        },
        "category": ["print", "logos"],
        "subCategory": "diploma",
        "image": "logo/terraforge/terraforge-logo.png",
        "images": [
            "logo/terraforge/terraforge-logo.png",
            "logo/terraforge/letterhead-terraforge.png",
            "logo/terraforge/bc front-terraforge.png",
            "logo/terraforge/bc back-terraforge.png",
            "logo/terraforge/brochure-terraforge.png",
            "logo/terraforge/agenda-terraforge.png",
            "logo/terraforge/envelope front-terraforge.png",
            "logo/terraforge/envelope back-terraforge.png",
            "logo/terraforge/flyer-terraforge.png",
            "logo/terraforge/notbook-terraforge.png"
        ],
        "link": "/portfolio/terraforge-branding",
        "featuredOnHome": true,
        "displayType": "standard",
        "detailsType": "stationery",
        "stationeryItems": [
            {
                "type": "standard",
                "title": { "en": "Logo", "ar": "الشعار" },
                "src": "logo/terraforge/terraforge-logo.png"
            },
            {
                "type": "scroll",
                "title": { "en": "Letterhead", "ar": "الورق الرسمي" },
                "src": "logo/terraforge/letterhead-terraforge.png"
            },
            {
                "type": "flip",
                "title": { "en": "Business Card", "ar": "بطاقة العمل" },
                "front": "logo/terraforge/bc front-terraforge.png",
                "back": "logo/terraforge/bc back-terraforge.png"
            },
            {
                "type": "flip",
                "title": { "en": "Envelope", "ar": "الظرف" },
                "front": "logo/terraforge/envelope front-terraforge.png",
                "back": "logo/terraforge/envelope back-terraforge.png"
            },
            {
                "type": "standard",
                "title": { "en": "Brochure", "ar": "بروشور" },
                "src": "logo/terraforge/brochure_terraforge.png"
            },
            {
                "type": "standard",
                "title": { "en": "Agenda", "ar": "أجندة" },
                "src": "logo/terraforge/agenda-terraforge.png"
            },
            {
                "type": "standard",
                "title": { "en": "Flyer", "ar": "فلاير" },
                "src": "logo/terraforge/flyer-terraforge.png"
            },
            {
                "type": "standard",
                "title": { "en": "Notebook", "ar": "دفتر ملاحظات" },
                "src": "logo/terraforge/notbook-terraforge.png"
            }
        ],
        "featured": false
    },
    {
        "id": "tulip-showcase",
        "title": {
            "en": "Tulip Showcase",
            "ar": "عرض Tulip"
        },
        "description": {
            "en": "Visual showcase for Tulip brand.",
            "ar": "عرض بصري لعلامة Tulip."
        },
        "category": ["branding", "logos"],
        "subCategory": "diploma",
        "image": "logo/tulip/tulip logo.png",
        "images": [
            "logo/tulip/tulip logo.png",
            "logo/tulip/tulip_business_cards.png",
            "logo/tulip/tulip_cake_packaging.png",
            "logo/tulip/tulip_coffee_cup_bag.png",
            "logo/tulip/tulip_cupcake_box.png",
            "logo/tulip/tulip_gift_card.png",
            "logo/tulip/tulip_mobile_app.png",
            "logo/tulip/tulip_staff_apparel.png",
            "logo/tulip/tulip_storefront.png"
        ],
        "link": "/portfolio/tulip-showcase",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "showcase",
        "featured": false
    },
    {
        "id": "verde-branding",
        "title": {
            "en": "Verde Branding",
            "ar": "هوية Verde"
        },
        "description": {
            "en": "Complete branding guidelines for Verde.",
            "ar": "دليل الهوية الكامل لـ Verde."
        },
        "category": ["branding", "logos"],
        "subCategory": "diploma",
        "image": "logo/verde/verde-logo.png",
        "images": [
            "logo/verde/verde-logo.png",
            "logo/verde/verde-guideline .png"
        ],
        "link": "/portfolio/verde-branding",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "guideline",
        "featured": false
    },
    {
        "id": "zeekr-print",
        "title": {
            "en": "Zeekr Brochure",
            "ar": "بروشور Zeekr"
        },
        "description": {
            "en": "Premium brochure design for Zeekr.",
            "ar": "تصميم بروشور فاخر لـ Zeekr."
        },
        "category": ["print"],
        "subCategory": "diploma",
        "image": "zeekr/zeekr_mockup_coffee_table.png",
        "images": [
            "zeekr/zeekr_mockup_coffee_table.png",
            "zeekr/zeekr_brochure_inside.png",
            "zeekr/zeekr_final_hero_sunset.png",
            "zeekr/zeekr_magazine_spread_1.png",
            "zeekr/zeekr_mockup_desk_spread.png",
            "zeekr/zeekr_mockup_showroom.png"
        ],
        "link": "/portfolio/zeekr-print",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "showcase",
        "featured": false
    },
    {
        "id": "programming-icons",
        "title": {
            "en": "Programming Icons",
            "ar": "أيقونات برمجة"
        },
        "description": {
            "en": "A set of custom designed programming and coding icons.",
            "ar": "مجموعة من الأيقونات المصممة خصيصاً للبرمجة والأكواد."
        },
        "category": ["icons"],
        "subCategory": "diploma",
        "image": "icon/21_coder_icons_grid.png",
        "images": [
            "icon/21_coder_icons_grid.png",
            "icon/01_code_brackets.png",
            "icon/02_bug_hunter.png",
            "icon/03_debugging.png",
            "icon/04_dark_mode.png",
            "icon/17_hot_fix.png"
        ],
        "link": "/portfolio/programming-icons",
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "showcase",
        "featured": false
    },
    {
        "id": "c2c-social",
        "title": {
            "en": "Challenge to Change",
            "ar": "تحدي التغيير (C2C)"
        },
        "description": {
            "en": "Social media campaign and brand awareness for Challenge to Change.",
            "ar": "حملة التواصل الاجتماعي والتواصل البصري لمبادرة تحدي التغيير."
        },
        "category": ["social"],
        "subCategory": "diploma",
        "image": "c2c/c2c.png",
        "images": [
            "c2c/c2c.png",
            "c2c/post_01.png",
            "c2c/post_02.png",
            "c2c/post_03.png",
            "c2c/post_04.png",
            "c2c/post_05.png",
            "c2c/post_06.png",
            "c2c/post_07.png",
            "c2c/post_08.png",
            "c2c/post_09.png",
            "c2c/post_10.png"
        ],
        "imageFit": "contain",
        "link": "/portfolio/c2c-social",
        "featuredOnHome": true,
        "displayType": "standard",
        "detailsType": "showcase",
        "featured": false
    }
];
