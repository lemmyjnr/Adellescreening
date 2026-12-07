"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Dna,
  Eye,
  FileText,
  FlaskConical,
  Heart,
  HeartHandshake,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Target,
  Users,
  X,
} from 'lucide-react';

const siteContent = {
  business: {
    name: 'Adelle Screening & Testing Services LLC',
    shortName: 'Adelle',
    subtitle: 'Screening & Testing Services',
    tagline: 'Professional. Confidential. Convenient.',
    locationSummary: 'Fort Worth, Texas',
    serviceArea: 'Serving Fort Worth and the greater DFW area',
    phoneDisplay: '210-870-9472',
    phoneHref: 'tel:+12108709472',
    email: 'info@adellescreeningservices.com',
    emailHref: 'mailto:info@adellescreeningservices.com',
    emails: [
      {
        address: 'info@adellescreeningservices.com',
        href: 'mailto:info@adellescreeningservices.com',
      },
      {
        address: 'patienceadeleye@adellescreeningservices.com',
        href: 'mailto:patienceadeleye@adellescreeningservices.com',
      },
      {
        address: 'pat.adeleye@hotmail.com',
        href: 'mailto:pat.adeleye@hotmail.com',
      },
    ],
    hours: [
      { label: 'Monday – Friday', value: 'By appointment' },
      { label: 'Saturday', value: 'By appointment' },
    ],
    logoLightBg: '/assets/images/logo-dark.png',
    logoDarkBg: '/assets/images/logo-light.png',
    streetAddress: '2462 E Long Ave, Suite 131, Fort Worth, TX 76106',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=2462+E+Long+Ave+Fort+Worth+TX+76106',
    founderBio: null,
    founderQualifications: [],
    accreditations: [],
    labPartners: [],
  },

  pricing: [],

  serviceOptions: [
    'Legal DNA Testing',
    'Non-Legal DNA Testing',
    'DOT Drug Screening',
    'Non-DOT Drug Screening',
    'Pre-Employment Screening',
    'Mobile Specimen Collection',
    'Corporate / Partnership Enquiry',
    'Other / Not Sure Yet',
  ],

  heroSlides: [
    {
      id: 'hero-1',
      badge: 'Fort Worth & Greater DFW',
      headlineLines: ['DNA Testing', 'and Drug', 'Screening.'],
      accentLineIndex: 1,
      description:
        'Find the right test, request an appointment, or speak to our team.',
      primaryCta: { label: 'Request an Appointment', path: '/request-an-appointment' },
      secondaryCta: { label: 'Request a Quote', path: '/contact', hash: 'request-a-quote' },
      src: '/assets/images/hero/hero-dna-drug-screening.jpg',
      alt: 'Smiling healthcare professional wearing a white medical coat and blue gloves holding a DNA collection swab and specimen tube',
      objectPositionClass:
        'object-[78%_18%] sm:object-[72%_20%] lg:object-[76%_22%]',
    },
    {
      id: 'hero-2',
      badge: 'Legal & Non-Legal Options',
      headlineLines: ['Confidential.', 'Accurate DNA', 'Collection.'],
      accentLineIndex: 1,
      description:
        'Professional paternity, family, immigration, and court-admissible chain-of-custody DNA collection.',
      primaryCta: { label: 'Explore DNA Testing', path: '/dna-testing' },
      secondaryCta: { label: 'Request an Appointment', path: '/request-an-appointment' },
      src: '/assets/images/hero/hero-family-dna-collection.jpg',
      alt: 'Healthcare professional explaining the DNA collection process to a family in a modern clinical environment',
      objectPositionClass:
        'object-[82%_20%] sm:object-[68%_22%] lg:object-[58%_25%]',
    },
    {
      id: 'hero-3',
      badge: 'Employers, Law Firms & Individuals',
      headlineLines: ['Reliable Drug', 'Screening.', 'Office & Mobile.'],
      accentLineIndex: 1,
      description:
        'DOT, non-DOT, and pre-employment specimen collection for employers, staffing agencies, healthcare facilities, and individuals.',
      primaryCta: { label: 'Explore Drug Screening', path: '/drug-screening' },
      secondaryCta: { label: 'Request a Quote', path: '/contact', hash: 'request-a-quote' },
      src: '/assets/images/hero/hero-drug-screening-collection.jpg',
      alt: 'Healthcare professional attending to a worker wearing a high-visibility safety vest and sealing a specimen collection container',
      objectPositionClass:
        'object-[76%_18%] sm:object-[68%_20%] lg:object-[62%_22%]',
    },
  ],

  serviceCardImages: {
    dna: {
      src: '/assets/images/services/dna-testing.jpg',
      alt: 'Female healthcare professional in a white coat and blue gloves holding a sterile DNA collection swab and specimen tube',
      objectPosition: '55% 22%',
    },
    drug: {
      src: '/assets/images/services/drug-screening.jpg',
      alt: 'Healthcare professional wearing protective eyewear and gloves handling and sealing a urine specimen container in a clinical setting',
      objectPosition: '45% 32%',
    },
    preEmployment: {
      src: '/assets/images/services/pre-employment-screening.jpg',
      alt: 'Healthcare professional reviewing pre-employment screening documentation with a worker wearing a high-visibility safety vest',
      objectPosition: '50% 20%',
    },
    mobile: {
      src: '/assets/images/services/mobile-specimen-collection.jpg',
      alt: 'Mobile healthcare specialist arriving at a client location with a portable specimen collection bag and tablet',
      objectPosition: '45% 20%',
    },
  },

  howItWorks: [
    {
      step: '01',
      title: 'Choose a Service',
      description:
        'Browse our DNA testing, drug screening, pre-employment, or mobile collection options to find the service that fits your needs.',
    },
    {
      step: '02',
      title: 'Send an Appointment Request',
      description:
        'Complete our short appointment or quote form with your preferred date, time, and contact details—no sensitive medical data required.',
    },
    {
      step: '03',
      title: 'Confirm Availability with Our Team',
      description:
        'Adelle’s team will reach out promptly to confirm your appointment slot, explain what to bring, and answer any questions.',
    },
  ],

  dnaTesting: {
    intro:
      'We offer confidential DNA collection services for individuals, families, legal professionals, and organisations in Fort Worth and across the greater DFW area.',
    legalVsNonLegal: [
      {
        title: 'Legal DNA Testing',
        badge: 'Chain of Custody',
        description:
          'For situations requiring legally admissible DNA results, we follow the applicable identity verification, documentation, and chain-of-custody procedures required by the testing laboratory and intended recipient.',
      },
      {
        title: 'Non-Legal DNA Testing',
        badge: 'Personal Knowledge',
        description:
          'For individuals and families seeking personal knowledge, we provide private, straightforward, and convenient non-legal DNA collection options (generally not suitable for court proceedings).',
      },
    ],
    confirmedTestTypes: [
      'Legal paternity testing',
      'Non-legal paternity testing',
      'Relationship DNA testing (where available)',
      'Family relationship testing',
      'Immigration-related DNA collection (subject to applicable requirements)',
      'Court-related DNA testing and chain-of-custody collection',
    ],
    collectionDetails:
      'Appointments are available at our Fort Worth location by appointment, with mobile specimen collection available for qualifying services and locations throughout the DFW area.',
    turnaroundNote:
      'Turnaround times depend on the test selected and the laboratory processing the samples. Our team will provide estimated timelines when confirming your appointment.',
    resultsDelivery:
      'Results are handled confidentially in accordance with the testing laboratory’s release procedures and applicable documentation requirements.',
  },

  drugScreening: {
    intro:
      'Adelle provides professional drug screening and specimen collection services for employers, organisations, and individuals. We work with established laboratory and testing partners to facilitate reliable specimen collection.',
    confirmedOptions: [
      'DOT drug testing (subject to applicable testing requirements)',
      'Non-DOT drug testing',
      'Pre-employment drug screening',
      'Random drug screening',
      'Post-accident drug testing',
      'Reasonable-suspicion testing',
      'Employer-requested drug screening',
      'Other available laboratory-based testing options',
    ],
    preEmploymentHighlights: [
      'Drug screening',
      'Specimen collection',
      'Employment-related testing coordination',
      'Other screening services as available through our partners',
    ],
    appointmentInfo:
      'Office-based appointments are scheduled Monday through Saturday in Fort Worth, with mobile specimen collection available for qualifying employers and appointments across the DFW metroplex.',
    whatToBring:
      'Please bring a valid government-issued photo ID and any employer authorisation form or testing order if applicable. Our team will confirm exact requirements when scheduling your visit.',
  },

  mobileCollection: {
    intro:
      'Skip the travel and waiting room. Adelle brings professional, confidential DNA and drug specimen collection directly to your workplace, law office, residence, or preferred location across Fort Worth and the greater DFW metroplex.',
    servicesAvailable: [
      'On-site workplace DOT & non-DOT drug screening',
      'Pre-employment & group employee specimen collection',
      'Post-accident & reasonable-suspicion on-site dispatch',
      'Mobile legal (chain-of-custody) DNA collection',
      'Private non-legal paternity & family DNA collection',
      'Scheduled multi-donor collection events for organisations',
    ],
    idealFor: [
      'Employers & HR teams minimising employee downtime',
      'Trucking, logistics & construction job sites',
      'Busy families & individuals needing private home visits',
      'Family law attorneys & legal offices',
      'Healthcare facilities & community organisations',
    ],
    howItWorks: [
      {
        step: '01',
        title: 'Request Mobile Availability',
        description:
          'Submit your preferred date, location, and testing type through our appointment or quote form.',
      },
      {
        step: '02',
        title: 'Confirm Logistics & Requirements',
        description:
          'Our team confirms travel availability across DFW, pricing, and any ID or paperwork needed.',
      },
      {
        step: '03',
        title: 'On-Site Professional Collection',
        description:
          'A trained Adelle collector arrives on time with sterile kits, completes chain-of-custody documentation, and coordinates lab delivery.',
      },
    ],
    coverageNote:
      'Mobile specimen collection is available by appointment for qualifying services throughout Fort Worth, Arlington, Dallas, and surrounding DFW communities.',
  },

  employersBusiness: {
    intro:
      'Keep your workplace safe, compliant, and productive. Adelle partners with employers, HR departments, staffing agencies, law firms, and organisations across DFW to deliver reliable drug screening and DNA collection programmes.',
    corporateServices: [
      'Pre-employment drug screening & rapid onboarding coordination',
      'DOT & non-DOT workplace drug testing programmes',
      'Random & periodic employee screening management',
      'Post-accident & reasonable-suspicion specimen collection',
      'On-site mobile collection for teams and job sites',
      'Legal chain-of-custody DNA collection for law firms & agencies',
    ],
    industriesServed: [
      'Corporate offices & HR departments',
      'Transportation, trucking & logistics fleets',
      'Staffing & recruitment agencies',
      'Healthcare facilities & clinics',
      'Family law firms & legal practices',
      'Construction, manufacturing & industrial teams',
      'Schools, educational & community organisations',
      'Government & child/family service agencies',
    ],
    accountBenefits: [
      'Dedicated corporate account & referral coordination',
      'Flexible Fort Worth office visits or on-site mobile collection',
      'Strict confidentiality and documented chain-of-custody protocols',
      'Responsive scheduling to reduce hiring delays and downtime',
    ],
  },

  about: {
    whoWeAre: [
      'Adelle Screening and Testing Services LLC is a professional screening and specimen collection company based in Fort Worth, Texas.',
      'We specialize in DNA testing, drug screening, and pre-employment testing services. We provide accessible, reliable, and confidential testing solutions while maintaining the highest standards of professionalism, customer service, and integrity.',
      'We understand that testing services are often connected to important personal, family, legal, and employment decisions. That is why we approach every client with respect, compassion, attention to detail, and a commitment to protecting their privacy.',
      'At Adelle, we believe every individual and organization deserves a professional testing experience built on trust and confidence.',
    ],
    vision: [
      'To become a leading and trusted provider of DNA testing, drug screening, and specimen collection services in DFW and beyond.',
      'We envision a future where individuals, families, employers, and organizations can access dependable testing services through a company recognized for its integrity, professionalism, convenience, and commitment to excellence.',
    ],
    missionIntro:
      'Our mission is to provide accurate, dependable, confidential, and accessible screening and specimen collection services that empower individuals and organizations to make informed decisions.',
    missionCommitments: [
      'Delivering professional and respectful customer service.',
      'Maintaining confidentiality and protecting client information.',
      'Following established collection procedures and applicable testing standards.',
      'Building lasting relationships with employers, attorneys, healthcare providers, and community organizations.',
      'Making testing services convenient through our office-based and mobile collection options.',
      'Continuously improving the quality of our services.',
    ],
    history: [
      'Adelle Screening and Testing Services LLC was established with a vision to make professional DNA testing and drug screening services more accessible to individuals, families, and businesses.',
      'We recognized the growing need for dependable specimen collection services, convenient testing options, and professional support for people navigating important family, legal, and employment-related matters.',
      'What began as a vision to provide reliable and customer-centered screening services has developed into a business committed to serving the Fort Worth and greater DFW community.',
      'Our journey is driven by the belief that quality service begins with trust, compassion, professionalism, and attention to detail. As we continue to grow, our commitment remains the same: to provide every client with a positive, respectful, and dependable experience.',
    ],
    coreValues: [
      {
        title: 'Integrity',
        description:
          'We conduct our business with honesty, accountability, and ethical practices.',
        icon: 'shield',
      },
      {
        title: 'Compassion',
        description:
          'We recognize that every client has unique needs. We treat everyone with dignity, kindness, and respect.',
        icon: 'heart',
      },
      {
        title: 'Excellence',
        description:
          'We strive to deliver high-quality services and maintain professional collection standards.',
        icon: 'award',
      },
      {
        title: 'Confidentiality',
        description:
          'We respect the privacy of our clients and handle sensitive information responsibly.',
        icon: 'lock',
      },
      {
        title: 'Customer Commitment',
        description:
          'We work to make every interaction convenient, professional, and stress-free.',
        icon: 'handshake',
      },
    ],
    whoWeServe: [
      'Individuals and families',
      'Family law attorneys and law firms',
      'Employers and human resource departments',
      'Transportation and trucking companies',
      'Healthcare facilities',
      'Staffing and recruitment agencies',
      'Schools and educational organizations',
      'Government and community organizations',
      'Child and family service organizations',
    ],
    partnerships: [
      'Family law firms requiring DNA testing services',
      'Employers seeking drug screening solutions',
      'Healthcare organizations needing specimen collection support',
      'Staffing agencies requiring pre-employment testing',
      'Community organizations and government agencies',
    ],
  },

  faqs: [
    {
      question: 'Where is Adelle located?',
      answer:
        'We are based in Fort Worth, Texas, and serve clients throughout the greater DFW area.',
    },
    {
      question: 'Do you offer legal and non-legal DNA testing?',
      answer:
        'Yes. We offer both legal and non-legal DNA collection options depending on whether you need court-admissible results or personal knowledge.',
    },
    {
      question: 'What is the difference between legal and non-legal DNA testing?',
      answer:
        'Legal DNA testing involves identity verification and documented chain-of-custody procedures. Non-legal testing is intended for personal knowledge and is generally not suitable for court proceedings.',
    },
    {
      question: 'Do you offer DOT drug testing?',
      answer:
        'Yes. We provide DOT and non-DOT drug screening collection services, subject to applicable testing requirements.',
    },
    {
      question: 'Do you offer mobile services?',
      answer:
        'Yes. Mobile specimen collection is available for qualifying services and appointments.',
    },
    {
      question: 'How long does it take to receive DNA results?',
      answer:
        'Turnaround times depend on the test selected and the laboratory processing the samples. We can provide estimated timelines when scheduling.',
    },
    {
      question: 'Do you work with businesses and law firms?',
      answer:
        'Absolutely. We welcome corporate accounts, professional referrals, and partnership opportunities. Contact us to discuss tailored service arrangements.',
    },
  ],
};

function SafeImage({
  src,
  alt,
  className = '',
  objectPosition,
  priority = false,
}) {
  const [hasError, setHasError] = useState(false);

  const imgStyle = objectPosition ? { objectPosition } : undefined;
  const loadingAttr = priority ? 'eager' : 'lazy';
  const fetchPriorityAttr = priority ? 'high' : undefined;

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#123458] to-[#0D9488] ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loadingAttr}
      fetchPriority={fetchPriorityAttr}
      decoding="async"
      style={imgStyle}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

function HeroCarousel({ navigate }) {
  const slides = siteContent.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    const firstSlide = slides[0];
    if (!firstSlide) return;
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = firstSlide.src;
    document.head.appendChild(link);
    return () => {
      if (link.parentNode) link.parentNode.removeChild(link);
    };
  }, [slides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Adelle Screening & Testing Services Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[540px] w-full overflow-hidden bg-[#0B1F3A] sm:h-[600px] lg:h-[675px]"
    >
      <style>{`
        @keyframes adelleSlideProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes adelleHeroPhotoPanZoom {
          0% { transform: scale(1) translate3d(0, 0, 0); }
          100% { transform: scale(1.1) translate3d(-1.5%, -1%, 0); }
        }
        @keyframes adelleGlowFloat {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.25; }
          50% { transform: translate3d(18px, -14px, 0) scale(1.08); opacity: 0.42; }
        }
      `}</style>

      <div
        aria-hidden="true"
        style={{ animation: 'adelleGlowFloat 8s ease-in-out infinite' }}
        className="pointer-events-none absolute -left-24 top-12 z-10 h-80 w-80 rounded-full bg-[#2DD4BF]/25 blur-3xl"
      />

      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${idx + 1} of ${slides.length}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-[850ms] ease-out ${
              isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
            }`}
          >
            <div
              key={isActive ? `photo-active-${slide.id}` : `photo-idle-${slide.id}`}
              style={
                isActive
                  ? {
                      animation: 'adelleHeroPhotoPanZoom 5.6s ease-out forwards',
                      animationPlayState: isPaused ? 'paused' : 'running',
                    }
                  : undefined
              }
              className="absolute inset-0 will-change-transform"
            >
              <SafeImage
                src={slide.src}
                alt={slide.alt}
                priority={idx === 0}
                className={`h-full w-full object-cover ${slide.objectPositionClass}`}
              />
            </div>

            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/92 via-[#0B1F3A]/65 to-[#0B1F3A]/15 sm:from-[#0B1F3A]/90 sm:via-[#0B1F3A]/55 sm:to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1F3A]/75 via-[#0B1F3A]/25 to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-center px-4 pb-16 pt-8 sm:px-6 lg:px-10">
              <div className="max-w-2xl">
                <div
                  className={`transition-all duration-700 ease-out ${
                    isActive
                      ? 'translate-y-0 opacity-100 delay-100'
                      : 'translate-y-4 opacity-0 delay-0'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-200 backdrop-blur-md sm:text-sm">
                    <ShieldCheck className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                    {slide.badge}
                  </span>
                </div>

                <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {slide.headlineLines.map((line, lineIdx) => {
                    const delayClasses = ['delay-200', 'delay-300', 'delay-[400ms]'];
                    return (
                      <span
                        key={line}
                        className={`block transition-all duration-700 ease-out ${
                          lineIdx === slide.accentLineIndex ? 'text-[#2DD4BF]' : 'text-white'
                        } ${
                          isActive
                            ? `translate-y-0 opacity-100 ${delayClasses[lineIdx] || 'delay-300'}`
                            : 'translate-y-5 opacity-0 delay-0'
                        }`}
                      >
                        {line}
                      </span>
                    );
                  })}
                </h1>

                <p
                  className={`mt-5 max-w-xl text-base leading-relaxed text-slate-200 transition-all duration-700 ease-out sm:text-lg ${
                    isActive
                      ? 'translate-y-0 opacity-100 delay-[480ms]'
                      : 'translate-y-4 opacity-0 delay-0'
                  }`}
                >
                  {slide.description}
                </p>

                <div
                  className={`mt-7 flex flex-wrap items-center gap-3.5 transition-all duration-700 ease-out ${
                    isActive
                      ? 'translate-y-0 opacity-100 delay-[580ms]'
                      : 'translate-y-4 opacity-0 delay-0'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => navigate(slide.primaryCta.path, slide.primaryCta.hash || '')}
                    className="group inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0F766E] hover:shadow-teal-900/40 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:ring-offset-2 focus:ring-offset-[#0B1F3A] sm:text-base"
                  >
                    <Calendar className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    {slide.primaryCta.label}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(slide.secondaryCta.path, slide.secondaryCta.hash || '')
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0B1F3A] sm:text-base"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {slide.secondaryCta.label}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <div className="pointer-events-auto flex items-center gap-2.5">
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.headlineLines.join(' ')}`}
                aria-current={active ? 'true' : 'false'}
                className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-300 ${
                  active ? 'w-12 bg-white/30' : 'w-2.5 bg-white/45 hover:bg-white/75'
                }`}
              >
                {active && (
                  <span
                    key={`progress-${activeIndex}-${isPaused ? 'paused' : 'running'}`}
                    style={{
                      animation: 'adelleSlideProgress 5s linear forwards',
                      animationPlayState: isPaused ? 'paused' : 'running',
                    }}
                    className="absolute inset-0 origin-left rounded-full bg-[#2DD4BF]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0B1F3A]/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#0D9488] focus:outline-none focus:ring-2 focus:ring-teal-300"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0B1F3A]/60 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#0D9488] focus:outline-none focus:ring-2 focus:ring-teal-300"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#0D9488]"
            >
              <span className="text-base font-semibold text-[#0B1F3A]">{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#0D9488] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function QuoteRequestForm({ idPrefix = 'quote' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    service: '',
    phone: '',
    organisation: '',
    details: '',
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.service) nextErrors.service = 'Please select a service.';
    if (!formData.details.trim() || formData.details.trim().length < 10) {
      nextErrors.details = 'Please briefly describe what you need (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.website) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setServerError('');
    setStatus('submitting');

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerError(data.error || 'Unable to send your quote request right now.');
        setStatus('error');
        return;
      }
      setStatus('success');
    } catch {
      setServerError('Network error. Please try again or call us directly.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      service: '',
      phone: '',
      organisation: '',
      details: '',
      website: '',
    });
    setErrors({});
    setServerError('');
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-teal-200 bg-teal-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D9488]" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-bold text-[#0B1F3A]">Quote Request Received</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Thank you, <span className="font-semibold">{formData.fullName}</span>. Your quote
              enquiry for <span className="font-semibold">{formData.service}</span> has been sent
              to our team, and we will respond to you shortly.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#132F55]"
            >
              Send another quote request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
        <p>
          For your privacy, please <strong>do not include</strong> medical information, test
          results, or ID details in this form. No file uploads are accepted here.
        </p>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Unable to send your quote request</p>
            <p className="mt-0.5 text-xs text-red-700">
              {serverError} You can also call us directly at {siteContent.business.phoneDisplay}.
            </p>
          </div>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-fullName`} className="block text-sm font-semibold text-[#0B1F3A]">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`${idPrefix}-fullName`}
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Jordan Taylor"
            aria-invalid={Boolean(errors.fullName)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
          {errors.fullName && <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="block text-sm font-semibold text-[#0B1F3A]">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
          {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-service`} className="block text-sm font-semibold text-[#0B1F3A]">
            Service <span className="text-red-600">*</span>
          </label>
          <select
            id={`${idPrefix}-service`}
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            aria-invalid={Boolean(errors.service)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          >
            <option value="">Select a service...</option>
            {siteContent.serviceOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-xs font-medium text-red-600">{errors.service}</p>}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-semibold text-[#0B1F3A]">
            Phone Number <span className="text-xs font-normal text-slate-500">(Optional)</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="e.g. (817) 555-0192"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-organisation`} className="block text-sm font-semibold text-[#0B1F3A]">
            Organisation Name <span className="text-xs font-normal text-slate-500">(Optional)</span>
          </label>
          <input
            id={`${idPrefix}-organisation`}
            type="text"
            value={formData.organisation}
            onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
            placeholder="Company, law firm, or agency"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-details`} className="block text-sm font-semibold text-[#0B1F3A]">
            What do you need? <span className="text-red-600">*</span>
          </label>
          <textarea
            id={`${idPrefix}-details`}
            rows={4}
            required
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            placeholder="Share a brief overview (e.g. number of tests, office or mobile collection, general timeframe)..."
            aria-invalid={Boolean(errors.details)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
          {errors.details && <p className="mt-1 text-xs font-medium text-red-600">{errors.details}</p>}
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2 disabled:opacity-60 sm:w-auto"
        >
          {status === 'submitting' ? 'Sending Request...' : 'Request a Quote'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

function AppointmentRequestForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    preferredDate: '',
    preferredTime: '',
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.service) nextErrors.service = 'Please choose a testing or collection service.';
    if (!formData.preferredDate) nextErrors.preferredDate = 'Please choose a preferred date.';
    if (!formData.preferredTime) nextErrors.preferredTime = 'Please choose a preferred time window.';
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.website) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setServerError('');
    setStatus('submitting');

    try {
      const res = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setServerError(data.error || 'Unable to submit your appointment request right now.');
        setStatus('error');
        return;
      }
      setStatus('success');
    } catch {
      setServerError('Network error. Please try again or call us directly.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      service: '',
      preferredDate: '',
      preferredTime: '',
      website: '',
    });
    setErrors({});
    setServerError('');
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-teal-200 bg-teal-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0D9488]" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-bold text-[#0B1F3A]">Appointment Request Sent</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Thank you, <span className="font-semibold">{formData.fullName}</span>. We have
              received your request for <span className="font-semibold">{formData.service}</span> on{' '}
              <span className="font-semibold">{formData.preferredDate}</span> ({formData.preferredTime}).
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Please note that this is an appointment request—not a confirmed booking yet. Adelle’s
              team will contact you shortly to confirm availability and next steps.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#132F55]"
            >
              Submit another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
        <p>
          Please leave medical information, test results, and ID details out of this form. No file
          uploads are required.
        </p>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Unable to submit your appointment request</p>
            <p className="mt-0.5 text-xs text-red-700">
              {serverError} You can also call {siteContent.business.phoneDisplay}.
            </p>
          </div>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="appt-website">Website</label>
        <input
          id="appt-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="appt-fullName" className="block text-sm font-semibold text-[#0B1F3A]">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Morgan Ellis"
            aria-invalid={Boolean(errors.fullName)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
          {errors.fullName && <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="appt-email" className="block text-sm font-semibold text-[#0B1F3A]">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
          {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="appt-phone" className="block text-sm font-semibold text-[#0B1F3A]">
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="e.g. (817) 555-0148"
            aria-invalid={Boolean(errors.phone)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
          {errors.phone && <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="appt-service" className="block text-sm font-semibold text-[#0B1F3A]">
            Service <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-service"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            aria-invalid={Boolean(errors.service)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          >
            <option value="">Select a service...</option>
            {siteContent.serviceOptions.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-xs font-medium text-red-600">{errors.service}</p>}
        </div>

        <div>
          <label htmlFor="appt-preferredDate" className="block text-sm font-semibold text-[#0B1F3A]">
            Preferred Date <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-preferredDate"
            type="date"
            required
            value={formData.preferredDate}
            onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
            aria-invalid={Boolean(errors.preferredDate)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          />
          {errors.preferredDate && <p className="mt-1 text-xs font-medium text-red-600">{errors.preferredDate}</p>}
        </div>

        <div>
          <label htmlFor="appt-preferredTime" className="block text-sm font-semibold text-[#0B1F3A]">
            Preferred Time <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-preferredTime"
            required
            value={formData.preferredTime}
            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
            aria-invalid={Boolean(errors.preferredTime)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
          >
            <option value="">Select a preferred time...</option>
            <option value="Morning (9:00 AM – 12:00 PM)">Morning (9:00 AM – 12:00 PM)</option>
            <option value="Early Afternoon (12:00 PM – 3:00 PM)">Early Afternoon (12:00 PM – 3:00 PM)</option>
            <option value="Late Afternoon (3:00 PM – 5:30 PM)">Late Afternoon (3:00 PM – 5:30 PM)</option>
            <option value="Saturday (By Appointment)">Saturday (By Appointment)</option>
          </select>
          {errors.preferredTime && <p className="mt-1 text-xs font-medium text-red-600">{errors.preferredTime}</p>}
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2 disabled:opacity-60 sm:w-auto"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          {status === 'submitting' ? 'Sending Request...' : 'Send Appointment Request'}
        </button>
      </div>
    </form>
  );
}

function HomePage({ navigate }) {
  const cards = [
    {
      key: 'dna',
      title: 'DNA Testing',
      badge: 'Legal & Non-Legal Options',
      badgeIcon: Dna,
      description:
        'Confidential paternity, relationship, family, immigration-related, and court-admissible chain-of-custody DNA collection in Fort Worth and the greater DFW area.',
      image: siteContent.serviceCardImages.dna,
      primaryLabel: 'View DNA Testing',
      primaryPath: '/dna-testing',
      secondaryLabel: 'Request Appointment',
      secondaryPath: '/request-an-appointment',
    },
    {
      key: 'drug',
      title: 'Drug Screening',
      badge: 'DOT & Non-DOT Testing',
      badgeIcon: FlaskConical,
      description:
        'Professional DOT, non-DOT, random, post-accident, reasonable-suspicion, and employer-requested specimen collection with established laboratory partners.',
      image: siteContent.serviceCardImages.drug,
      primaryLabel: 'View Drug Screening',
      primaryPath: '/drug-screening',
      secondaryLabel: 'Request a Quote',
      secondaryPath: '/contact',
      secondaryHash: 'request-a-quote',
    },
    {
      key: 'preEmployment',
      title: 'Employers & Business Services',
      badge: 'Employers & HR Teams',
      badgeIcon: Building2,
      description:
        'Streamline your hiring and compliance with timely pre-employment drug screening, DOT/non-DOT programmes, and corporate testing coordination for businesses and agencies.',
      image: siteContent.serviceCardImages.preEmployment,
      primaryLabel: 'Explore Business Services',
      primaryPath: '/employers-business-services',
      secondaryLabel: 'Request a Quote',
      secondaryPath: '/contact',
      secondaryHash: 'request-a-quote',
    },
    {
      key: 'mobile',
      title: 'Mobile Collection Services',
      badge: 'Fort Worth & Greater DFW',
      badgeIcon: Car,
      description:
        'Convenient on-site DNA and drug screening collection for qualifying appointments—bringing professional, confidential service directly to your workplace or preferred location.',
      image: siteContent.serviceCardImages.mobile,
      primaryLabel: 'Explore Mobile Collection',
      primaryPath: '/mobile-collection-services',
      secondaryLabel: 'Request Mobile Visit',
      secondaryPath: '/request-an-appointment',
    },
  ];

  return (
    <div>
      <HeroCarousel navigate={navigate} />

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">Our Services</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
            Our Testing &amp; Collection Services
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Select a service below to learn how we can help, or request a quote if you would like to
            discuss your requirements first.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {cards.map((card) => {
            const BadgeIcon = card.badgeIcon;
            return (
              <article
                key={card.key}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-teal-300 hover:shadow-md"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#0B1F3A] sm:h-60 md:h-64 lg:h-[268px]">
                  <SafeImage
                    src={card.image.src}
                    alt={card.image.alt}
                    objectPosition={card.image.objectPosition}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1F3A]/80 via-[#0B1F3A]/30 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0B1F3A] shadow-xs backdrop-blur-xs">
                    <BadgeIcon className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                    {card.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-[#0B1F3A]">{card.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {card.description}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(card.primaryPath)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#132F55] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                    >
                      {card.primaryLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(card.secondaryPath, card.secondaryHash || '')}
                      className="text-sm font-semibold text-[#0D9488] transition hover:text-[#0F766E] hover:underline"
                    >
                      {card.secondaryLabel}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">Simple Process</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Booking a test or requesting a corporate quote takes only a few minutes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {siteContent.howItWorks.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-base font-extrabold text-[#0D9488] ring-1 ring-teal-200">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {siteContent.pricing.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0B1F3A]">Transparent Pricing</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {siteContent.pricing.map((tier) => (
              <div key={tier.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h3 className="text-lg font-bold text-[#0B1F3A]">{tier.name}</h3>
                <p className="mt-2 text-2xl font-extrabold text-[#0D9488]">{tier.price}</p>
                <p className="mt-2 text-sm text-slate-600">{tier.notes}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">Fast Response</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
              Request a Quote
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Need pricing for legal or non-legal DNA testing, DOT/non-DOT drug screening,
              pre-employment programmes, or mobile collection? Send us a quick enquiry and our team
              will respond promptly.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <Phone className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <a href={siteContent.business.phoneHref} className="font-semibold text-[#0B1F3A] hover:text-[#0D9488]">
                  {siteContent.business.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-3 text-sm text-slate-700">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <div className="flex flex-col space-y-1">
                  {siteContent.business.emails.map((item) => (
                    <a
                      key={item.address}
                      href={item.href}
                      className="break-all font-semibold text-[#0B1F3A] hover:text-[#0D9488]"
                    >
                      {item.address}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <MapPin className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <span>{siteContent.business.serviceArea}</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => navigate('/request-an-appointment')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] hover:text-[#0F766E] hover:underline"
              >
                Ready to book a date instead? Request an Appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteRequestForm idPrefix="home-quote" />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">Common Questions</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact', 'request-a-quote')}
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0F766E] sm:self-auto"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Request a Quote
            </button>
          </div>

          <div className="mt-8">
            <FaqAccordion items={siteContent.faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}

function DnaTestingPage({ navigate }) {
  const dna = siteContent.dnaTesting;

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-200">
              <Dna className="h-3.5 w-3.5" aria-hidden="true" />
              DNA Collection Services
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              DNA Testing Services
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {dna.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => navigate('/request-an-appointment')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request an Appointment
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact', 'request-a-quote')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Request a Quote
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#123458] shadow-xl">
              <div className="h-64 sm:h-72">
                <SafeImage
                  src={siteContent.heroSlides[1].src}
                  alt={siteContent.heroSlides[1].alt}
                  objectPosition="55% 22%"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {dna.legalVsNonLegal.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <span className="inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                {item.badge}
              </span>
              <h2 className="mt-3 text-xl font-bold text-[#0B1F3A]">{item.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#0B1F3A]">Available DNA Test Types</h2>
            <p className="mt-2 text-sm text-slate-600">
              We support individuals, families, attorneys, and organisations with the following collection options:
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {dna.confirmedTestTypes.map((test) => (
                <li key={test} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-sm font-medium text-slate-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  <span>{test}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
                <MapPin className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                Sample Collection
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{dna.collectionDetails}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
                <Clock className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                Expected Turnaround Times
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{dna.turnaroundNote}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
                <Lock className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                How You Receive Results
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{dna.resultsDelivery}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function DrugScreeningPage({ navigate }) {
  const drug = siteContent.drugScreening;

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-200">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              Workplace &amp; Individual Screening
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Drug Screening &amp; Pre-Employment Services
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {drug.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => navigate('/request-an-appointment')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request an Appointment
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact', 'request-a-quote')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Request a Quote
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#123458] shadow-xl">
              <div className="h-64 sm:h-72">
                <SafeImage
                  src={siteContent.heroSlides[2].src}
                  alt={siteContent.heroSlides[2].alt}
                  objectPosition="55% 22%"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-bold text-[#0B1F3A]">Drug Screening Options</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {drug.confirmedOptions.map((opt) => (
                  <li key={opt} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-sm font-medium text-slate-800">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-bold text-[#0B1F3A]">Pre-Employment Screening</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We help employers streamline their hiring and workplace screening processes with
                timely, professional collection and coordination.
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {drug.preEmploymentHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 rounded-xl bg-teal-50/60 p-3.5 text-sm font-medium text-[#0B1F3A]">
                    <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="h-52">
                <SafeImage
                  src={siteContent.serviceCardImages.drug.src}
                  alt={siteContent.serviceCardImages.drug.alt}
                  objectPosition={siteContent.serviceCardImages.drug.objectPosition}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
                  <Car className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                  Office &amp; Mobile Appointments
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{drug.appointmentInfo}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
                <FileText className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                What to Bring
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{drug.whatToBring}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function MobileCollectionPage({ navigate }) {
  const mobile = siteContent.mobileCollection;

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-200">
              <Car className="h-3.5 w-3.5" aria-hidden="true" />
              On-Site &amp; Mobile DFW Coverage
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Mobile Collection Services
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {mobile.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => navigate('/request-an-appointment')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request a Mobile Visit
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact', 'request-a-quote')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Request a Quote
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#123458] shadow-xl">
              <div className="h-64 sm:h-72">
                <SafeImage
                  src={siteContent.serviceCardImages.mobile.src}
                  alt={siteContent.serviceCardImages.mobile.alt}
                  objectPosition={siteContent.serviceCardImages.mobile.objectPosition}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#0B1F3A]">Available Mobile Collection Options</h2>
            <p className="mt-2 text-sm text-slate-600">
              Our trained collectors follow the same strict privacy and chain-of-custody standards
              on-site as in our Fort Worth office:
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {mobile.servicesAvailable.map((item) => (
                <li key={item} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-sm font-medium text-slate-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
                <Users className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                Who Benefits Most
              </h3>
              <ul className="mt-4 space-y-2.5">
                {mobile.idealFor.map((client) => (
                  <li key={client} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <span>{client}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
                <MapPin className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                DFW Service Area
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{mobile.coverageNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
          <h2 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">How Mobile Collection Works</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {mobile.howItWorks.map((step) => (
              <div key={step.step} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-sm font-extrabold text-[#0D9488] ring-1 ring-teal-200">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0B1F3A]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function EmployersBusinessPage({ navigate }) {
  const emp = siteContent.employersBusiness;

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10 lg:py-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-teal-200">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              Corporate, Legal &amp; Workplace Programmes
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Employers &amp; Business Services
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {emp.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => navigate('/contact', 'request-a-quote')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Request a Corporate Quote
              </button>
              <button
                type="button"
                onClick={() => navigate('/request-an-appointment')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Schedule Testing
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#123458] shadow-xl">
              <div className="h-64 sm:h-72">
                <SafeImage
                  src={siteContent.serviceCardImages.preEmployment.src}
                  alt={siteContent.serviceCardImages.preEmployment.alt}
                  objectPosition={siteContent.serviceCardImages.preEmployment.objectPosition}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-bold text-[#0B1F3A]">Workplace Screening &amp; Business Solutions</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {emp.corporateServices.map((service) => (
                  <li key={service} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-sm font-medium text-slate-800">
                    <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-2xl font-bold text-[#0B1F3A]">Organisations We Partner With</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {emp.industriesServed.map((industry) => (
                  <li key={industry} className="flex items-start gap-2.5 rounded-xl bg-teal-50/60 p-3.5 text-sm font-medium text-[#0B1F3A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <span>{industry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-[#0B1F3A] p-6 text-white shadow-xs sm:p-8">
              <h2 className="text-xl font-bold">Why Businesses Choose Adelle</h2>
              <ul className="mt-5 space-y-3">
                {emp.accountBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/contact', 'request-a-quote')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
                >
                  Open a Corporate Account
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-[#0B1F3A]">
                <Phone className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                Speak with Our Corporate Team
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Need recurring pre-employment screening, DOT compliance testing, or on-site
                collection for your staff? Call us directly to discuss tailored rates.
              </p>
              <a
                href={siteContent.business.phoneHref}
                className="mt-4 inline-flex items-center gap-2 text-base font-bold text-[#0D9488] hover:underline"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {siteContent.business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutPage({ navigate }) {
  const about = siteContent.about;

  const valueIconMap = {
    shield: ShieldCheck,
    heart: Heart,
    award: Award,
    lock: Lock,
    handshake: HeartHandshake,
  };

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">About Adelle</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Trusted DNA Testing &amp; Drug Screening in Fort Worth &amp; DFW
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            {siteContent.business.tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">Who We Are</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {about.whoWeAre.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1F3A] shadow-md">
              <div className="h-72 sm:h-80">
                <SafeImage
                  src={siteContent.serviceCardImages.dna.src}
                  alt={siteContent.serviceCardImages.dna.alt}
                  objectPosition={siteContent.serviceCardImages.dna.objectPosition}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-teal-200">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#0B1F3A]">Our Vision</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {about.vision.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-teal-200">
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#0B1F3A]">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{about.missionIntro}</p>
              <ul className="mt-4 space-y-2.5">
                {about.missionCommitments.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1F3A] shadow-md">
              <div className="h-72 sm:h-80">
                <SafeImage
                  src={siteContent.serviceCardImages.mobile.src}
                  alt={siteContent.serviceCardImages.mobile.alt}
                  objectPosition={siteContent.serviceCardImages.mobile.objectPosition}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">Our History (Our Story)</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {about.history.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-teal-200">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">Our Culture</p>
              <h2 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">Our Five Core Values</h2>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {about.coreValues.map((val) => {
              const Icon = valueIconMap[val.icon] || ShieldCheck;
              return (
                <div key={val.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <Icon className="h-5 w-5 text-[#0D9488]" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold text-[#0B1F3A]">{val.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-[#0B1F3A]">
              <Users className="h-5 w-5 text-[#0D9488]" aria-hidden="true" />
              Who We Serve
            </h2>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {about.whoWeServe.map((client) => (
                <li key={client} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  <span>{client}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#0B1F3A] p-6 text-white shadow-xs sm:p-8">
            <h2 className="text-2xl font-bold">Corporate &amp; Community Partnerships</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              We welcome partnerships with businesses, attorneys, healthcare providers, employers,
              and community organisations to establish corporate accounts and referral arrangements.
            </p>
            <ul className="mt-5 space-y-2.5">
              {about.partnerships.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => navigate('/contact', 'request-a-quote')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
              >
                Discuss a Partnership
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactPage({ quoteRef }) {
  const biz = siteContent.business;

  return (
    <div>
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">Get in Touch</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Contact Adelle Screening &amp; Testing Services
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Speak to our team directly or complete the quote form below to discuss individual,
            legal, or corporate testing requirements.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[#0B1F3A]">Direct Contact</h2>
              <div className="mt-4 space-y-4">
                <a href={biz.phoneHref} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 transition hover:bg-teal-50">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</p>
                    <p className="text-base font-bold text-[#0B1F3A]">{biz.phoneDisplay}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</p>
                    <div className="mt-1 flex flex-col space-y-1.5">
                      {biz.emails.map((item) => (
                        <a
                          key={item.address}
                          href={item.href}
                          className="break-all text-sm font-bold text-[#0B1F3A] transition hover:text-[#0D9488] sm:text-base"
                        >
                          {item.address}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B1F3A]">
                <Clock className="h-5 w-5 text-[#0D9488]" aria-hidden="true" />
                Business Hours
              </h2>
              <dl className="mt-4 space-y-2.5 text-sm">
                {biz.hours.map((row) => (
                  <div key={row.label} className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0">
                    <dt className="font-medium text-slate-700">{row.label}</dt>
                    <dd className="font-semibold text-[#0B1F3A]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#0B1F3A]">
                <MapPin className="h-5 w-5 text-[#0D9488]" aria-hidden="true" />
                Location
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#0B1F3A]">{biz.locationSummary}</p>
              <p className="mt-1 text-sm text-slate-600">{biz.serviceArea}</p>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <iframe
                  title="Adelle Screening & Testing Services Location Map - Fort Worth, Texas"
                  src="https://www.google.com/maps?q=2462+E+Long+Ave,+Fort+Worth,+TX+76106&output=embed"
                  className="h-52 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              {biz.streetAddress && <p className="mt-2 text-sm text-slate-700">{biz.streetAddress}</p>}
              <a
                href={biz.directionsUrl || 'https://www.google.com/maps/search/?api=1&query=2462+E+Long+Ave+Fort+Worth+TX+76106'}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:underline"
              >
                Get Directions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div id="request-a-quote" ref={quoteRef} className="scroll-mt-24 lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-[#0B1F3A]">Request a Quote</h2>
            <p className="mt-1.5 mb-5 text-sm text-slate-600">
              Tell us what you need and we will reply with details and next steps.
            </p>
            <QuoteRequestForm idPrefix="contact-quote" />
          </div>
        </div>
      </section>
    </div>
  );
}

function AppointmentPage() {
  return (
    <div>
      <section className="bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">Schedule a Visit</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Request an Appointment
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Submit your preferred date and time below. This form sends an appointment request—our
            team will contact you to confirm availability before your visit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <AppointmentRequestForm />
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-base font-bold text-[#0B1F3A]">What Happens Next?</h2>
              <ol className="mt-3 space-y-3 text-sm text-slate-600">
                <li className="flex gap-2.5">
                  <span className="font-bold text-[#0D9488]">1.</span>
                  <span>Our team reviews your requested service, date, and preferred time.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-[#0D9488]">2.</span>
                  <span>We reach out by phone or email to confirm your slot and share any preparation details.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-[#0D9488]">3.</span>
                  <span>Attend your appointment in Fort Worth or arrange a qualifying mobile collection visit.</span>
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-base font-bold text-[#0B1F3A]">Prefer to Call?</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Speak directly with our team during business hours.
              </p>
              <a
                href={siteContent.business.phoneHref}
                className="mt-4 inline-flex items-center gap-2 text-base font-bold text-[#0D9488] hover:underline"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {siteContent.business.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default function AdelleWebsite() {
  const [currentPath, setCurrentPath] = useState('/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const quoteSectionRef = useRef(null);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Drug Testing', path: '/drug-screening' },
    { label: 'DNA Testing', path: '/dna-testing' },
    { label: 'Mobile Collection Services', path: '/mobile-collection-services' },
    { label: 'Employers & Business Services', path: '/employers-business-services' },
    { label: 'Contact Us', path: '/contact' },
  ];

  useEffect(() => {
    const titles = {
      '/': 'DNA Testing & Drug Screening | Adelle Screening & Testing Services LLC',
      '/about': 'About Us | Adelle Screening & Testing Services LLC',
      '/drug-screening': 'Drug Testing Services | Adelle Screening & Testing Services LLC',
      '/dna-testing': 'DNA Testing Services | Adelle Screening & Testing Services LLC',
      '/mobile-collection-services': 'Mobile Collection Services | Adelle Screening & Testing Services LLC',
      '/employers-business-services': 'Employers & Business Services | Adelle Screening & Testing Services LLC',
      '/contact': 'Contact Us & Request a Quote | Adelle Screening & Testing Services LLC',
      '/request-an-appointment': 'Request an Appointment | Adelle Screening & Testing Services LLC',
    };
    document.title = titles[currentPath] || siteContent.business.name;
  }, [currentPath]);

  const navigate = (path, hash = '') => {
    setCurrentPath(path);
    setMobileMenuOpen(false);

    if (path === '/contact' && hash === 'request-a-quote') {
      setTimeout(() => {
        if (quoteSectionRef.current) {
          quoteSectionRef.current.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/dna-testing':
        return <DnaTestingPage navigate={navigate} />;
      case '/drug-screening':
        return <DrugScreeningPage navigate={navigate} />;
      case '/mobile-collection-services':
        return <MobileCollectionPage navigate={navigate} />;
      case '/employers-business-services':
        return <EmployersBusinessPage navigate={navigate} />;
      case '/about':
        return <AboutPage navigate={navigate} />;
      case '/contact':
        return <ContactPage quoteRef={quoteSectionRef} />;
      case '/request-an-appointment':
        return <AppointmentPage />;
      case '/':
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex shrink-0 items-center gap-2.5 rounded-lg text-left focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
          >
            <img
              src={siteContent.business.logoLightBg}
              alt="Adelle Screening and Testing Services LLC"
              className="h-12 w-auto object-contain sm:h-14"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                if (e.currentTarget.nextElementSibling) {
                  e.currentTarget.nextElementSibling.style.display = 'flex';
                }
              }}
            />
            <span className="hidden items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#2DD4BF] shadow-xs">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base font-extrabold leading-tight text-[#0B1F3A]">
                  {siteContent.business.shortName}
                </span>
                <span className="block text-[11px] font-medium text-slate-500">
                  {siteContent.business.subtitle}
                </span>
              </span>
            </span>
          </button>

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => {
              const active = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-semibold transition ${
                    active
                      ? 'bg-slate-100 text-[#0B1F3A]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1F3A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <button
              type="button"
              onClick={() => navigate('/request-an-appointment')}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#0D9488] px-4 py-2.5 text-[13px] font-semibold text-white shadow-xs transition hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Request an Appointment
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center rounded-lg p-2.5 text-[#0B1F3A] hover:bg-slate-100 xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 xl:hidden"
          >
            <div className="space-y-1">
              {navItems.map((item) => {
                const active = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => navigate(item.path)}
                    className={`block w-full rounded-lg px-3.5 py-2.5 text-left text-sm font-semibold ${
                      active
                        ? 'bg-teal-50 text-[#0D9488]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => navigate('/request-an-appointment')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Request an Appointment
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact', 'request-a-quote')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0B1F3A]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Request a Quote
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <footer className="bg-[#0B1F3A] text-slate-300">
        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <img
                src={siteContent.business.logoDarkBg}
                alt="Adelle Screening and Testing Services LLC"
                className="h-14 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextElementSibling) {
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }
                }}
              />
              <div className="hidden items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#2DD4BF]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-base font-bold text-white">{siteContent.business.name}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {siteContent.business.tagline} {siteContent.business.serviceArea}.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-teal-300">Services</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button type="button" onClick={() => navigate('/drug-screening')} className="hover:text-white">
                    Drug Testing
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/dna-testing')} className="hover:text-white">
                    DNA Testing
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/mobile-collection-services')} className="hover:text-white">
                    Mobile Collection Services
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/employers-business-services')} className="hover:text-white">
                    Employers &amp; Business Services
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-teal-300">Quick Links</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button type="button" onClick={() => navigate('/about')} className="hover:text-white">
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/request-an-appointment')} className="hover:text-white">
                    Request an Appointment
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/contact', 'request-a-quote')} className="hover:text-white">
                    Request a Quote
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/contact')} className="hover:text-white">
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-teal-300">Contact</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href={siteContent.business.phoneHref} className="hover:text-white">
                    {siteContent.business.phoneDisplay}
                  </a>
                </li>
                {siteContent.business.emails.map((item) => (
                  <li key={item.address}>
                    <a href={item.href} className="break-all hover:text-white">
                      {item.address}
                    </a>
                  </li>
                ))}
                <li className="text-slate-400">{siteContent.business.locationSummary}</li>
                <li className="text-slate-400">Mon – Sat: By appointment</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
              <p>
                © {new Date().getFullYear()}{' '}
                <span className="font-semibold text-white">{siteContent.business.name}</span>. All
                rights reserved.
              </p>
              <p className="mt-2">
                <a
                  href="https://trinarymedia.lovable.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#2DD4BF] transition hover:underline"
                >
                  Designed by Trinary Digital Lab
                </a>
              </p>
            </div>
        </div>
      </footer>
    </div>
  );
}