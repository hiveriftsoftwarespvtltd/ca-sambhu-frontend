import heroFinancial from '@/assets/images/hero/financial-advisory.webp';
import heroConsultation from '@/assets/images/hero/corporate-consultation.webp';
import heroGrowth from '@/assets/images/hero/business-growth.webp';

import homeAboutFirm from '@/assets/images/home/about-firm.webp';
import homeWhyChooseUs from '@/assets/images/home/why-choose-us.webp';
import homeAdvisoryProcess from '@/assets/images/home/advisory-process.webp';
import homeFinancialTools from '@/assets/images/home/financial-tools.webp';
import homeConsultation from '@/assets/images/home/consultation.webp';
import homeFaqSupport from '@/assets/images/home/faq-support.webp';

import auditBanner from '@/assets/images/services/audit-assurance/banner.webp';
import auditCard from '@/assets/images/services/audit-assurance/card.webp';
import auditOverview from '@/assets/images/services/audit-assurance/overview.webp';

import taxBanner from '@/assets/images/services/taxation-advisory/banner.webp';
import taxCard from '@/assets/images/services/taxation-advisory/card.webp';
import taxOverview from '@/assets/images/services/taxation-advisory/overview.webp';

import finBanner from '@/assets/images/services/financial-advisory/banner.webp';
import finCard from '@/assets/images/services/financial-advisory/card.webp';
import finOverview from '@/assets/images/services/financial-advisory/overview.webp';

import cfoBanner from '@/assets/images/services/virtual-cfo/banner.webp';
import cfoCard from '@/assets/images/services/virtual-cfo/card.webp';
import cfoOverview from '@/assets/images/services/virtual-cfo/overview.webp';

import msmeBanner from '@/assets/images/services/msme-funding/banner.webp';
import msmeCard from '@/assets/images/services/msme-funding/card.webp';
import msmeOverview from '@/assets/images/services/msme-funding/overview.webp';

import startupBanner from '@/assets/images/services/startup-advisory/banner.webp';
import startupCard from '@/assets/images/services/startup-advisory/card.webp';
import startupOverview from '@/assets/images/services/startup-advisory/overview.webp';

import indManufacturing from '@/assets/images/industries/manufacturing.webp';
import indIt from '@/assets/images/industries/information-technology.webp';
import indEcommerce from '@/assets/images/industries/ecommerce.webp';
import indHealthcare from '@/assets/images/industries/healthcare.webp';
import indEducation from '@/assets/images/industries/education.webp';
import indRealEstate from '@/assets/images/industries/real-estate.webp';
import indLogistics from '@/assets/images/industries/logistics.webp';
import indHospitality from '@/assets/images/industries/hospitality.webp';
import indStartups from '@/assets/images/industries/startups.webp';
import indMsmes from '@/assets/images/industries/msmes.webp';
import indNgos from '@/assets/images/industries/ngos-trusts.webp';
import indFinancialServices from '@/assets/images/industries/financial-services.webp';

import aboutOfficeHero from '@/assets/images/about/office-hero.webp';
import aboutAuthPanel from '@/assets/images/about/auth-panel.webp';
import articlesEditorialHero from '@/assets/images/articles/editorial-hero.webp';
import contactConsultationHero from '@/assets/images/contact/consultation-hero.webp';
import calculatorGstHero from '@/assets/images/calculator/gst-hero.webp';
import fallbackArticle from '@/assets/images/fallback/article-default.webp';

export const IMAGES = {
  hero: [
    {
      src: heroFinancial,
      alt: 'Modern corporate boardroom prepared for financial advisory meetings',
      eyebrow: 'CHARTERED ACCOUNTANTS & FINANCIAL ADVISORS',
      title: 'Financial Clarity. Strategic Direction. Sustainable Growth.',
      description:
        'Professional audit, taxation, financial advisory, and business funding services for startups, MSMEs, and growing enterprises.',
    },
    {
      src: heroConsultation,
      alt: 'Financial professionals discussing taxation, audit, and compliance strategy',
      eyebrow: 'Audit, Tax & Regulatory Compliance',
      title: 'Independent Assurance & Disciplined Tax Governance',
      description:
        'Structured statutory audits, GST reconciliation, and corporate compliance designed for clarity and stakeholder trust.',
    },
    {
      src: heroGrowth,
      alt: 'Contemporary corporate towers symbolizing enterprise growth and capital strategy',
      eyebrow: 'Advisory & Capital Readiness',
      title: 'Empowering MSMEs & Startups With Financial Clarity',
      description:
        'From entity structuring and DPIIT support to Virtual CFO reporting and project finance documentation.',
    },
  ],
  home: {
    aboutFirm: {
      src: homeAboutFirm,
      alt: 'Professionals reviewing financial advisory plans in a meeting',
    },
    whyChooseUs: {
      src: homeWhyChooseUs,
      alt: 'Advisory team collaborating on client strategy and financial planning',
    },
    advisoryProcess: {
      src: homeAdvisoryProcess,
      alt: 'Structured financial assessment and planning session',
    },
    financialTools: {
      src: homeFinancialTools,
      alt: 'Calculator and financial documents prepared for GST estimation',
    },
    consultationCta: {
      src: homeConsultation,
      alt: 'Executive office space representing confidential advisory consultations',
    },
    faqSupport: {
      src: homeFaqSupport,
      alt: 'Advisory specialist available to assist with compliance questions',
    },
  },
  services: {
    'audit-assurance': {
      banner: auditBanner,
      card: auditCard,
      overview: auditOverview,
      alt: 'Audit professionals verifying financial statements and compliance records',
    },
    'taxation-advisory': {
      banner: taxBanner,
      card: taxCard,
      overview: taxOverview,
      alt: 'Taxation planning documents, GST calculations, and compliance schedules',
    },
    'financial-advisory': {
      banner: finBanner,
      card: finCard,
      overview: finOverview,
      alt: 'Financial analytics charts and corporate strategy planning',
    },
    'virtual-cfo': {
      banner: cfoBanner,
      card: cfoCard,
      overview: cfoOverview,
      alt: 'Executive leadership team reviewing monthly MIS and cash flow forecasts',
    },
    'msme-funding-advisory': {
      banner: msmeBanner,
      card: msmeCard,
      overview: msmeOverview,
      alt: 'Industrial manufacturing operations supported by working capital and project finance',
    },
    'startup-advisory': {
      banner: startupBanner,
      card: startupCard,
      overview: startupOverview,
      alt: 'Startup founders planning entity structure, budgets, and fundraising readiness',
    },
  },
  industries: {
    Manufacturing: indManufacturing,
    'IT & Software': indIt,
    'E-commerce': indEcommerce,
    Healthcare: indHealthcare,
    Education: indEducation,
    'Real Estate': indRealEstate,
    Logistics: indLogistics,
    Hospitality: indHospitality,
    Startups: indStartups,
    MSMEs: indMsmes,
    'NGOs & Trusts': indNgos,
    'Professional Services': indFinancialServices,
  },
  pages: {
    aboutHero: aboutOfficeHero,
    authPanel: aboutAuthPanel,
    articlesHero: articlesEditorialHero,
    contactHero: contactConsultationHero,
    gstHero: calculatorGstHero,
  },
  fallbacks: {
    article: fallbackArticle,
    service: finCard,
  },
};

export function getArticleFallbackImage(category = '') {
  const key = String(category).toLowerCase();
  if (key.includes('gst') || key.includes('tax') || key.includes('tds')) return taxCard;
  if (key.includes('startup')) return startupCard;
  if (key.includes('audit')) return auditCard;
  if (key.includes('company') || key.includes('law')) return cfoCard;
  return fallbackArticle;
}
