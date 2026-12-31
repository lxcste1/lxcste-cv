export const translations = {
  es: {
    metadata: {
      title: "Lucas Tello | Product Engineer",
      description: "Product Engineer con más de 5 años de experiencia profesional en frontend. Construcción de productos con React, TypeScript e integración experimental de IA.",
    },
    cv: {
      title: "Currículums",
      description: "Elegí el perfil y el idioma que mejor se adapten a la oportunidad.",
      download: "Descargar CV",
      product: "Product Engineer",
      frontend: "Desarrollador Frontend",
      es: "Español",
      en: "Inglés",
    },
    experiment: {
      title: "NT Pinturas — Prospección comercial con IA",
      status: "Proyecto experimental",
      description: "Structured Outputs con Zod y validación de evidencia; AI Evals independientes del proveedor con 30 casos sintéticos; Tool Calling con herramientas de solo lectura simuladas, límites de ejecución, observabilidad y tests deterministas. Evaluación de Gemini bajo ejecución explícita y controlada, sin integración productiva del CRM.",
    },
    nav: {
      home: "Inicio",
      projects: "Proyectos",
      contact: "Contacto",
    },
    footer: {
      rights: "Todos los derechos reservados.",
    },
    contact: {
      title: "Contacto",
      subtitle: "¿Tenés una oportunidad laboral o un proyecto en mente? Hablemos.",
      info: {
        title: "Información de contacto",
        email: "Email",
        phone: "Teléfono",
        location: "Disponibilidad",
        locationValue: "Ciudadano de la UE · Disponible para trasladarme a España",
        social: "Redes sociales",
      },
      form: {
        name: "Nombre",
        namePlaceholder: "Tu nombre",
        email: "Email",
        emailPlaceholder: "tu@email.com",
        subject: "Asunto",
        subjectPlaceholder: "¿De qué quieres hablar?",
        message: "Mensaje",
        messagePlaceholder: "Contame sobre tu proyecto...",
        send: "Enviar mensaje",
        sending: "Enviando...",
        success: "Mensaje enviado correctamente. Te responderé pronto.",
        error: "Hubo un error al enviar el mensaje. Intentá de nuevo.",
      },
    },
    projects: {
      title: "Proyectos",
      subtitle:
        "Una selección de proyectos personales y profesionales en los que he trabajado.",
      viewProject: "Ver proyecto",
      inDevelopment: "En desarrollo",
      comingSoon: "Próximamente",
      items: [
        {
          title: "Team Builder",
          description:
            "Producto para organizar partidos, votar, invitar jugadores y balancear equipos. Integra Supabase y Zustand; alcanzó 100 usuarios activos.",
          technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Supabase",
            "Zustand",
            "Firebase",
          ],
          url: "https://www.team-builder.com.ar/",
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797605719/portfolio/team-builder_screenshot_uqn96j.png",
          status: "active",
        },
        {
          title: "Origen del Sur",
          description:
            "E-commerce de mates y accesorios artesanales con catálogo de 50 productos publicados y una operación comercial que alcanzó más de 200 ventas.",
          technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Supabase",
          ],
          url: "https://origendelsur.com.ar/",
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797605832/portfolio/origendelsur_screenshot_biakll.png",
          status: "active",
        },
        {
          title: "Regalito",
          description:
            "Producto para organizar sorteos privados de amigo invisible, grupos y listas de deseos. Autenticación Google y OTP, invitaciones personalizadas y webhooks de Resend con validación de firma e idempotencia.",
          technologies: ["Next.js", "React", "TypeScript", "Supabase", "Resend", "Webhooks"],
          url: "https://regalitoapp.com.ar/",
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797606108/portfolio/regalito_screenshot_emkaur.png",
          status: "active",
        },
        {
          title: "Slotify",
          description:
            "SaaS multiempresa en evolución para reservas y clases: reglas de cupos, roles, horarios recurrentes y recuperaciones, con arquitectura Next.js, NestJS y Neon.",
          technologies: ["Next.js", "TypeScript", "NestJS", "Prisma", "Neon", "Firebase"],
          url: "https://slotify.ar",
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797605569/portfolio/slotify_screenshot_lpvdqs.png",
          status: "active",
        },
        {
          title: "LANAcomments",
          description:
            "Widget de comentarios integrable para sitios web, con autenticación, moderación y gestión de conversaciones.",
          technologies: ["React", "TypeScript", "Supabase", "Google Auth"],
          url: null,
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797606095/portfolio/lanacomments_screenshot_jzsdyl.png",
          status: "development",
        },
      ],
    },
    resume: {
      hero: {
        eyebrow: "Product Engineer / React · TypeScript · Integración de IA",
        heading: "Construyo productos digitales, del problema a la solución.",
        summary: "Soy Lucas Tello, desarrollador de software con más de 5 años de experiencia profesional en frontend. Construyo productos propios desde la definición del MVP y las reglas de negocio hasta su implementación, despliegue y evolución, con React, Next.js y TypeScript. Actualmente profundizo en integración y evaluación de IA.",
        cta: "Ver proyectos seleccionados",
        contact: "Contactame",
      },
      currently: {
        label: "Actualmente",
        ariaLabel: "En este momento",
        items: [
          "Construyendo sistemas frontend compartidos en LA NACION",
          "Desarrollando Slotify, un SaaS multiempresa",
          "Experimentando con integración y evaluación de IA",
        ],
      },
      profile: {
        eyebrow: "Perfil",
        statement: "Combino pensamiento de producto y especialización frontend con integraciones, autenticación, datos y calidad. Me interesa entender el problema, definir el alcance y construir soluciones mantenibles que respondan a necesidades reales.",
      },
      openToRemote: "Ciudadanía italiana (UE) · Sin patrocinio de visa · Disponible para trasladarme a España",
      experienceSection: {
        eyebrow: "01 / Experiencia",
        title: "Experiencia entregando interfaces útiles y escalables.",
      },
      expertise: {
        eyebrow: "02 / Especialidad",
        title: "Los problemas de ingeniería que disfruto resolver.",
        items: [
          "Arquitectura Frontend",
          "Design Systems",
          "Ingeniería de producto",
          "Performance y Core Web Vitals",
          "SEO técnico",
          "Integración y evaluación de IA",
        ],
      },
      ai: {
        eyebrow: "03 / Ingeniería con IA",
        heading: "De desarrollar con IA a integrar IA en productos.",
        description: "Aplico desarrollo basado en especificaciones (SDD), OpenSpec, OpenCode y agentes de IA para planificar, implementar y revisar software. En NT Pinturas desarrollo una línea experimental de inteligencia para prospección comercial, separada del CRM productivo.",
      },
      projectsSection: {
        eyebrow: "04 / Proyectos seleccionados",
        title: "Proyectos construidos a partir del problema.",
        flagship: {
          label: "Proyecto principal / En desarrollo",
          title: "Slotify",
          description: "Definí el problema del producto, el alcance del MVP y los requerimientos de una plataforma SaaS multiempresa para gestionar turnos y clases. Diseñé reglas reutilizables para reservas, servicios, capacidad, roles, horarios recurrentes y recuperación de clases.",
          details: { architecture: "Arquitectura", stack: "Stack", focus: "Enfoque", archValue: "SaaS multiempresa", stackValue: "Next.js / TypeScript / NestJS / Neon / Firebase", focusValue: "Reglas de negocio / UX de producto" },
        },
        rows: [
          { title: "Team Builder", description: "Organización de partidos, votaciones, invitaciones y balance de equipos; Supabase y Zustand. Alcanzó 100 usuarios activos.", url: "https://www.team-builder.com.ar/" },
          { title: "Origen del Sur", description: "E-commerce de mates artesanales y accesorios: catálogo de 50 productos y más de 200 ventas.", url: "https://origendelsur.com.ar/" },
          { title: "Regalito", description: "Sorteos privados, grupos y listas de deseos; autenticación Google y OTP, invitaciones personalizadas y webhooks de Resend.", url: "https://regalitoapp.com.ar/" },
        ],
      },
      technology: {
        eyebrow: "05 / Herramientas",
        title: "Tecnologías elegidas para entregar productos confiables.",
      },
      education: {
        label: "Educación",
        degree: "Ingeniería en Informática",
        period: "UNDAV / 2019 - Actualidad",
        foundation: "Formación complementaria",
        foundationItems: [
          { title: "Programación avanzada", detail: "React, Angular y Node.js (Express) · UTN / 2021" },
          { title: "Programación web", detail: "HTML, CSS, JavaScript, MySQL y PHP · UTN / 2016" },
        ],
      },
      cta: "Construyamos algo con criterio",
    },
  },
  en: {
    metadata: {
      title: "Lucas Tello | Product Engineer",
      description: "Product Engineer with 5+ years of professional frontend experience. Building products with React, TypeScript and experimental AI integration.",
    },
    cv: {
      title: "Resumes",
      description: "Choose the profile and language that match the opportunity.",
      download: "Download CV",
      product: "Product Engineer",
      frontend: "Frontend Developer",
      es: "Spanish",
      en: "English",
    },
    experiment: {
      title: "NT Pinturas — AI commercial prospecting",
      status: "Experimental project",
      description: "Structured outputs with Zod and evidence validation; provider-neutral AI Evals with 30 synthetic cases; tool calling with simulated read-only tools, execution budgets, observability and deterministic tests. Opt-in, bounded Gemini evaluation without production CRM integration.",
    },
    nav: {
      home: "Home",
      projects: "Projects",
      contact: "Contact",
    },
    footer: {
      rights: "All rights reserved.",
    },
    contact: {
      title: "Contact",
      subtitle: "Have a job opportunity or project in mind? Let's talk.",
      info: {
        title: "Contact information",
        email: "Email",
        phone: "Phone",
        location: "Availability",
        locationValue: "EU citizen · Open to relocating to Spain",
        social: "Social media",
      },
      form: {
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "you@email.com",
        subject: "Subject",
        subjectPlaceholder: "What do you want to talk about?",
        message: "Message",
        messagePlaceholder: "Tell me about your project...",
        send: "Send message",
        sending: "Sending...",
        success: "Message sent successfully. I'll get back to you soon.",
        error: "There was an error sending the message. Please try again.",
      },
    },
    projects: {
      title: "Projects",
      subtitle:
        "A selection of personal and professional projects I've worked on.",
      viewProject: "View project",
      inDevelopment: "In development",
      comingSoon: "Coming soon",
      items: [
        {
          title: "Team Builder",
          description:
            "Product for match organization, voting, player invitations and team balancing. Integrates Supabase and Zustand; reached 100 active users.",
          technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Supabase",
            "Zustand",
            "Firebase",
          ],
          url: "https://www.team-builder.com.ar/",
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797605719/portfolio/team-builder_screenshot_uqn96j.png",
          status: "active",
        },
        {
          title: "Origen del Sur",
          description:
            "E-commerce for handcrafted mate gourds and accessories, with 50 published products and a business operation that reached more than 200 sales.",
          technologies: [
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Supabase",
          ],
          url: "https://origendelsur.com.ar/",
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797605832/portfolio/origendelsur_screenshot_biakll.png",
          status: "active",
        },
        {
          title: "Regalito",
          description:
            "Product for private Secret Santa draws, groups and wishlists. Google and email OTP authentication, personalized invitations and Resend webhooks with signature validation and idempotency.",
          technologies: ["Next.js", "React", "TypeScript", "Supabase", "Resend", "Webhooks"],
          url: "https://regalitoapp.com.ar/",
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797606108/portfolio/regalito_screenshot_emkaur.png",
          status: "active",
        },
        {
          title: "Slotify",
          description:
            "Multi-tenant SaaS in active development for bookings and classes: capacity, roles, recurring schedules and make-up classes with Next.js, NestJS and Neon.",
          technologies: ["Next.js", "TypeScript", "NestJS", "Prisma", "Neon", "Firebase"],
          url: "https://slotify.ar",
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797605569/portfolio/slotify_screenshot_lpvdqs.png",
          status: "active",
        },
        {
          title: "LANAcomments",
          description:
            "Embeddable comments widget for websites, featuring authentication, moderation and conversation management.",
          technologies: ["React", "TypeScript", "Supabase", "Google Auth"],
          url: null,
          imageUrl:
            "https://res.cloudinary.com/dznm0lzwj/image/upload/v1797606095/portfolio/lanacomments_screenshot_jzsdyl.png",
          status: "development",
        },
      ],
    },
    resume: {
      hero: {
        eyebrow: "Product Engineer / React · TypeScript · AI Integration",
        heading: "Building digital products, from problem to solution.",
        summary: "I'm Lucas Tello, a software developer with 5+ years of professional frontend experience. I build independent products from MVP definition and business rules to implementation, deployment and iteration with React, Next.js and TypeScript. I'm currently expanding into AI integration and evaluation.",
        cta: "Explore selected work",
        contact: "Get in touch",
      },
      currently: {
        label: "Currently",
        ariaLabel: "Current focus",
        items: [
          "Building shared frontend systems at LA NACION",
          "Developing Slotify, a multi-tenant SaaS",
          "Experimenting with AI integration and evaluation",
        ],
      },
      profile: {
        eyebrow: "Profile",
        statement: "I combine product thinking and frontend craft with integrations, authentication, data and quality. I focus on understanding the problem, defining scope and building maintainable solutions for real needs.",
      },
      openToRemote: "Italian citizenship (EU) · No visa sponsorship required · Open to relocating to Spain",
      experienceSection: {
        eyebrow: "01 / Experience",
        title: "A track record of shipping useful, scalable interfaces.",
      },
      expertise: {
        eyebrow: "02 / Expertise",
        title: "The engineering problems I enjoy owning.",
        items: [
          "Frontend Architecture",
          "Design Systems",
          "Product Engineering",
          "Performance & Core Web Vitals",
          "Technical SEO",
          "AI Integration & Evaluation",
        ],
      },
      ai: {
        eyebrow: "03 / AI Engineering",
        heading: "From AI-assisted development to AI integration.",
        description: "I use specification-driven development (SDD), OpenSpec, OpenCode and AI agents to plan, implement and review software. At NT Pinturas, I am developing an experimental commercial prospecting intelligence workflow, separate from the production CRM.",
      },
      projectsSection: {
        eyebrow: "04 / Selected work",
        title: "Projects built from the problem outward.",
        flagship: {
          label: "Flagship project / In development",
          title: "Slotify",
          description: "Defined the product problem, MVP scope and requirements for a multi-tenant appointment and class-management platform. Designed reusable rules for bookings, services, capacity, roles, recurring schedules and class recovery.",
          details: { architecture: "Architecture", stack: "Stack", focus: "Focus", archValue: "Multi-tenant SaaS", stackValue: "Next.js / TypeScript / NestJS / Neon / Firebase", focusValue: "Business rules / Product UX" },
        },
        rows: [
          { title: "Team Builder", description: "Match organization, voting, invitations and team balancing; Supabase and Zustand. Reached 100 active users.", url: "https://www.team-builder.com.ar/" },
          { title: "Origen del Sur", description: "E-commerce for handcrafted mate gourds and accessories: 50 published products and over 200 sales.", url: "https://origendelsur.com.ar/" },
          { title: "Regalito", description: "Private gift draws, groups and wishlists; Google and OTP authentication, personalized invitations and Resend webhooks.", url: "https://regalitoapp.com.ar/" },
        ],
      },
      technology: {
        eyebrow: "05 / Toolkit",
        title: "Tools chosen for dependable product delivery.",
      },
      education: {
        label: "Education",
        degree: "Computer Engineering studies",
        period: "UNDAV / 2019 - Present",
        foundation: "Additional training",
        foundationItems: [
          { title: "Advanced Programming", detail: "React, Angular and Node.js (Express) · UTN / 2021" },
          { title: "Web Development", detail: "HTML, CSS, JavaScript, MySQL and PHP · UTN / 2016" },
        ],
      },
      cta: "Let's build something considered",
    },
  },
} as const;

export type { Language, TranslationKey } from "@/types/language";
