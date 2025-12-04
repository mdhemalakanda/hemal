import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'hemal.akanda.39@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi hemal, I am reaching out to you because...',
    upworkProfile:
        'https://www.upwork.com/freelancers/~019e70c8ecdcac97a3?mp_source=share',
    mail: 'mailto:hemal.akanda.39@gmail.com',
    whatsapp: 'https://wa.me/8801758632013',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/mdhemalakhand1999' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/mdhemalakhand23/' },
    { name: 'facebook', url: 'https://www.facebook.com/md.hemal.akanda.2025/' },
    { name: 'upwork', url: GENERAL_INFO.upworkProfile },
];

export const MY_STACK = {
    frontend: [
        {
            name: 'HTML',
            icon: '/logo/html.png',
        },
        {
            name: 'CSS3',
            icon: '/logo/css.png',
        },
        {
            name: 'Sass',
            icon: '/logo/sass.png',
        },
        {
            name: 'Bootstrap',
            icon: '/logo/bootstrap.svg',
        },
        {
            name: 'Javascript',
            icon: '/logo/js.png',
        },
        {
            name: 'JQuery',
            icon: '/logo/jquery.png',
        },
    ],
    backend: [
        {
            name: 'WordPress',
            icon: '/logo/wordpress.png',
        },
        {
            name: 'WooCommerce',
            icon: '/logo/woocommerce.png',
        },
        {
            name: 'Elementor',
            icon: '/logo/elementor.png',
        },
        {
            name: 'JavaScript',
            icon: '/logo/js.png',
        },
        {
            name: 'Tutor LMS',
            icon: '/logo/tutor.gif',
        },
        {
            name: 'Academy LMS',
            icon: '/logo/academy.png',
        },
    ],
    payment: [
        {
            name: 'Bkash',
            icon: '/logo/bkash.png',
        },
        {
            name: 'SSLCommerz',
            icon: '/logo/sslcommerz.png',
        },
        {
            name: 'ShurjoPay',
            icon: '/logo/surjopay.png',
        },
        {
            name: 'UddoktaPay',
            icon: '/logo/uddoktapay.png',
        },
    ],
    database: [
        {
            name: 'MySQL',
            icon: '/logo/mysql.svg',
        },
    ],
    tools: [
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'cPanel',
            icon: '/logo/cpanel.png',
        },
        {
            name: 'REST API Integration',
            icon: '/logo/rest-api.png',
        },
        {
            name: 'API Development',
            icon: '/logo/api-dev.png',
        },
        {
            name: 'SEO Optimization',
            icon: '/logo/seo.png',
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Histudy - Education',
        slug: 'histudy',
        liveUrl: 'https://rainbowthemes.net/themes/histudy/',
        year: 2025,
        description: `
      This project is built for modern online educational platforms. It has helped over 1300+ clients create their own fully functional e-learning websites. <br/><br/>

      Key Features:<br/>
      <ul>
          <li>🛠️ Advanced Customization – Powerful admin controls to manage courses, teachers, quizzes, products, and settings.</li>
          <li>👩‍🏫 Multi-Teacher Support – Add instructors, manage profiles, assign courses, and monitor performance.</li>
          <li>🎓 Advanced Course Filtering – Smart filtering options to help students easily find the right course.</li>
          <li>💳 Online Payment System – Integrated secure payment gateways for smooth online enrollment.</li>
          <li>📝 Online Quiz System – Create quizzes, auto-grade results, and track student progress.</li>
          <li>🛒 Product Upload – Upload and sell digital or physical learning materials from the same platform.</li>
          <li>📱 Fully Responsive – Visually optimized for all screen sizes and devices.</li>
          <li>⚡ High Performance – Fast rendering with an optimized Next.js frontend.</li>
      </ul><br/>

      Technical Highlights:
      <ul>
          <li>Built advanced course, quiz, and product management modules.</li>
          <li>Implemented secure and scalable online payment workflow.</li>
          <li>Developed reusable UI components using shadcn for consistent design.</li>
          <li>Optimized data fetching and caching strategies for maximum performance.</li>
          <li>Integrated multi-teacher architecture with role-based permissions.</li>
      </ul>
    `,
        role: `
        Full-Stack Developer <br/>
        Owned the full development process for this education platform:
        <ul>
            <li>🛠️ Backend: Customized Tutor LMS & Academy LMS for course, quiz, and instructor management</li>
            <li>🧩 LMS Extensions: Added custom fields, course filters, and teacher role enhancements</li>
            <li>🎨 Frontend: Built modern, responsive UI components using Tailwind CSS and shadcn</li>
            <li>🔄 State Management: Implemented efficient client-side data handling for courses and user dashboards</li>
            <li>🖥️ Admin Panel: Customized LMS admin pages for easy course, quiz, and student management</li>
            <li>💳 Integrations: Added secure online payment gateways for smooth enrollment</li>
            <li>📚 Learning Features: Implemented product upload, quiz logic, and student progress tracking</li>
        </ul>
        `,

        techStack: [
            'WordPress',
            'Tutor LMS',
            'Academy LMS',
            'Elementor',
            'WooCommerce',
        ],
        thumbnail: '/projects/thumbnail/histudy.webp',
        longThumbnail: '/projects/long/histudy.webp',
        images: [
            '/projects/images/histudy-1.webp',
            '/projects/images/histudy-2.webp',
            '/projects/images/histudy-3.webp',
        ],
    },

    {
        title: 'Progery – Plastic Surgery',
        slug: 'epikcart',
        techStack: ['WooCommerce', 'WordPress', 'Elementor'],
        thumbnail: '/projects/thumbnail/progery.webp',
        longThumbnail: '/projects/long/progery.webp',
        images: [
            '/projects/images/progery-1.webp',
            '/projects/images/progery-2.webp',
            '/projects/images/progery-3.webp',
            '/projects/images/progery-4.webp',
            '/projects/images/progery-5.webp',
        ],
        liveUrl: 'https://wp.bdevs.net/progery/home-05/',
        year: 2023,
        description: `
         This project is a complete WordPress theme built from scratch for modern hospital and plastic surgery websites. 
        It helps medical professionals create a clean, responsive, and easy-to-use online presence.<br/><br/>

        Key Features:<br/>
        <ul>
            <li>🏥 Hospital-Friendly Layout – Ready-made sections for doctors, departments, surgery services, and treatments.</li>
            <li>🧩 Elementor Support – Fully drag-and-drop page building with custom widgets for doctors, testimonials, pricing, and FAQs.</li>
            <li>💳 WooCommerce Integration – Allows selling medical products, booking services, and handling payments.</li>
            <li>📅 Appointment Layouts – Pre-designed appointment and scheduling sections for patient bookings.</li>
            <li>📱 Fully Responsive – Optimized for all screen sizes including mobile, tablet, and desktop.</li>
            <li>⚡ High Performance – Clean code, optimized assets, and fast loading experience.</li>
            <li>🎨 Custom UI Components – Designed unique blocks for medical services, surgery details, and patient stories.</li>
        </ul><br/>
        `,
        role: `Full-Stack WordPress Developer <br/>
        Managed the full theme development process for this hospital & plastic surgery project:
        <ul>
            <li>🛠️ Theme Development: Built a fully custom WordPress theme structure without using any starter themes.</li>
            <li>🎨 Elementor Design: Created custom Elementor widgets for medical services, doctors, pricing, and patient testimonials.</li>
            <li>💳 WooCommerce Setup: Integrated WooCommerce for medical product sales and service payments.</li>
            <li>🔧 Custom Features: Developed appointment layouts, surgery detail sections, and department listings.</li>
            <li>📱 Responsiveness: Ensured the entire theme works perfectly across all devices.</li>
            <li>🖥️ Admin Experience: Added theme options for easy control over colors, layout, and branding.</li>
            <li>⚡ Optimization: Improved page speed, minimized assets, and followed clean coding standards.</li>
        </ul>`,
    },

    {
        title: 'Biden - Job Boarding',
        slug: 'biden',
        techStack: ['wordpress', 'elementor', 'wp-job-manager'],
        thumbnail: '/projects/thumbnail/biden.png',
        longThumbnail: '/projects/long/biden.webp',
        images: [
            '/projects/images/biden-1.webp',
            '/projects/images/biden-2.webp',
            '/projects/images/biden-3.webp',
            '/projects/images/biden-4.webp',
            '/projects/images/biden-5.webp',
        ],
        liveUrl: 'https://www.bdevs.net/wp/biden/',
        year: 2023,
        description: `
         Biden – Job Boarding is a complete end-to-end recruitment and job listing platform built to help companies publish jobs, manage applicants, and streamline the hiring process. It provides a seamless experience for both job seekers and employers, offering modern UI, powerful search tools, and full admin control.
        `,
        role: `I built this entire project from scratch, handling:
            <ul>
                <li>Full system architecture</li>
                <li>Backend development (job engine, applicants, admin management)</li>
                <li>Frontend UI & UX</li>
                <li>Dashboard creation (Admin & Employer)</li>
            </ul>
`,
    },

    {
        title: 'Lovelee – Wedding & Planner',
        slug: 'lovelee',
        techStack: [
            'WooCommerce',
            'WordPress',
            'Elementor',
            'Kirki',
            'CF7',
            'HTML5',
            'CSS3',
        ],
        thumbnail: '/projects/thumbnail/lovelee.webp',
        longThumbnail: '/projects/long/lovelee.webp',
        images: [
            '/projects/images/lovelee-1.webp',
            '/projects/images/lovelee-2.webp',
            '/projects/images/lovelee-3.webp',
        ],
        liveUrl: 'https://bdevs.net/wp/lovelee/',
        year: 2023,
        description:
            'Lovelee is a beautifully crafted WordPress theme designed for weddings, event planning, and related services. It provides a fully responsive and RTL-ready experience, allowing users to create elegant, professional websites effortlessly. With seamless WooCommerce integration, Lovelee enables online bookings and service sales, while Elementor and Kirki give users intuitive customization options without touching a single line of code.',
        role: `As the WordPress developer, I:<br/>
        - Designed and implemented the theme from scratch, ensuring responsiveness and RTL support.<br/>
        - Integrated WooCommerce for smooth online bookings and product/service sales.<br/>
        - Built custom layouts and dynamic sections using Elementor and Kirki for easy client customization.<br/>
        - Ensured cross-browser compatibility and optimized performance using modern HTML5 & CSS3 practices.<br/>
        - Developed and styled forms with Contact Form 7 to handle user inquiries efficiently.`,
    },

    {
        title: 'Epixx - eCommerce',
        slug: 'epixx',
        techStack: ['WordPress', 'WooCommerce', 'Elementor', 'ACF'],
        thumbnail: '/projects/thumbnail/epixx.jpg',
        longThumbnail: '/projects/long/epixx.jpg',
        images: [
            '/projects/images/epixx-1.jpg',
            '/projects/images/epixx-2.jpg',
            '/projects/images/epixx-3.jpg',
        ],
        liveUrl: 'https://codeskdhaka.com/wp/epixx/',
        year: 2023,
        description:
            'This project was created to provide businesses with a modern, fully-featured online store that offers a seamless shopping experience for customers. It focuses on clean design, intuitive navigation, and smooth performance, making it easy for clients to showcase products and manage sales efficiently.',
        role: `I developed this eCommerce platform from scratch, handling:<br/>
        <ul>
        <li>Full website architecture and setup</li>
        <li>Custom WooCommerce product management</li>
        <li>Dynamic page building using Elementor and ACF</li>
        <li>Optimizing user experience and responsive design</li>
        </ul>
        `,
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Team Lead (WordPress Development)',
        company: 'Rainbow Themes',
        duration: 'Feb 2024 - Present',
    },
    {
        title: 'Senior WordPress Developer',
        company: 'GetWeb LTD.',
        duration: 'Mar 2023 - Feb 2024',
    },
    {
        title: 'Senior WordPress Developer',
        company: 'Codebasket LTD.',
        duration: 'Sep 2022 - Mar 2023',
    },
    {
        title: 'Junior HTML Developer - Mid WordPress',
        company: 'BDevs',
        duration: 'Jan 2021 - Aug 2022',
    },
];
