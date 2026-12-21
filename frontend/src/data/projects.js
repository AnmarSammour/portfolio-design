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
 * - featuredOnHome: boolean (Home page displays exactly 3: 2 UI/UX + 1 Graphic Design)
 */
export const projects = [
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
        "subCategory": "diploma",
        "image": "ui/learn-ui.png",
        "images": [
            "ui/learn-ui.png"
        ],
        "link": "/portfolio/learn-ui",
        "featuredOnHome": true,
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
        "featuredOnHome": true,
        "displayType": "standard",
        "detailsType": "standard",
        "featured": true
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
        "featuredOnHome": true,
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
        "featuredOnHome": false,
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
        "featuredOnHome": false,
        "displayType": "standard",
        "detailsType": "showcase",
        "featured": false
    }
];
