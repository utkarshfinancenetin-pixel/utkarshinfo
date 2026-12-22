import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { COMPANY_CONFIG } from "../data/companyConfig";
import { LOAN_PRODUCTS_BY_SLUG } from "../data/loanProducts";

const SITE_URL = `https://${COMPANY_CONFIG.websiteDomain}`;
const DEFAULT_IMAGE = `${SITE_URL}/favicon.png`;
const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const STATIC_ROUTE_SEO = {
  "/": {
    title: "Utkarsh Finance | Aapki Umeed Ka Finance | Official Portal",
    description:
      "Utkarsh Finance (Utkarsh Finance Service | MSME Udyam Reg: UDYAM-UP-53-0047690) - Transparent Home Loans, Personal Loans, Business & MSME Loans aligned with RBI Fair Practices & Digital Lending Guidelines. Interest rates 8.50%-24.00% p.a., tenure 12-360 months, subject to KYC & CIBIL eligibility.",
    keywords:
      "Utkarsh Finance, Utkarsh Finance Info, Utkarsh Finance Service, utkarshfinance.info, UDYAM-UP-53-0047690, online loan apply India, MSME loan, home loan, personal loan, business loan, loan against property, car loan, education loan, EMI calculator, RBI guidelines, Mainpuri loan service, Ahmedabad loan service",
  },
  "/about-us": {
    title: "About Us | Utkarsh Finance Service",
    description:
      "Learn about Utkarsh Finance Service (MSME Reg: UDYAM-UP-53-0047690), our mission, transparent underwriting standards, RBI-aligned Fair Practices, and leadership team serving borrowers across India.",
    keywords:
      "About Utkarsh Finance, Utkarsh Finance Service, Utkarsh Finance Info, UDYAM-UP-53-0047690, Mainpuri finance office, Ahmedabad finance office, RBI Fair Practices Code, trusted loan provider India",
  },
  "/online-loan-apply": {
    title: "Apply for Loan Online | Utkarsh Finance",
    description:
      "Submit your online loan application with Utkarsh Finance for Home Loan, Personal Loan, Business Loan, MSME Loan, Loan Against Property, Vehicle or Education Loan. Transparent KFS & credit-bureau assessed approval.",
    keywords:
      "online loan apply, apply loan online India, Utkarsh Finance loan application, MSME loan apply online, personal loan apply online, home loan apply online, business loan apply India, quick loan enquiry, CIBIL 650 loan",
  },
  "/emi-calculator": {
    title: "Loan EMI Calculator | Utkarsh Finance",
    description:
      "Calculate monthly EMI, total interest, processing fees, and repayment schedule for Home, Personal, Business, and MSME Loans using Utkarsh Finance's free online EMI Calculator.",
    keywords:
      "EMI calculator, loan EMI calculator India, home loan EMI calculator, personal loan EMI calculator, business loan EMI calculator, MSME loan EMI calculator, monthly installment calculator, Utkarsh Finance",
  },
  "/contact-us": {
    title: "Contact Us & Grievance Redressal | Utkarsh Finance",
    description:
      "Contact Utkarsh Finance Service support team in Mainpuri and Ahmedabad. Phone: +91 8273078351, Email: support@utkarshfinance.net. Grievance redressal details aligned with RBI guidelines.",
    keywords:
      "Utkarsh Finance contact, Utkarsh Finance customer care number, Utkarsh Finance phone number, grievance redressal officer, Mainpuri office, Ahmedabad Maninagar office, support@utkarshfinance.net",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Utkarsh Finance",
    description:
      "Read the Privacy Policy of Utkarsh Finance Service explaining how we collect, protect, and process personal data in compliance with the DPDP Act and RBI guidelines.",
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions | Utkarsh Finance",
    description:
      "Review the Terms and Conditions governing loan applications, digital services, KFS disclosures, and portal usage on Utkarsh Finance.",
  },
  "/term-of-use": {
    title: "Terms of Use | Utkarsh Finance",
    description:
      "Read the website Terms of Use for Utkarsh Finance Service official portal.",
  },
  "/cookie-policy": {
    title: "Cookie Policy | Utkarsh Finance",
    description:
      "Understand how Utkarsh Finance uses cookies and similar technologies to improve website functionality and security.",
  },
  "/rbi-guidelines": {
    title: "RBI Guidelines & Fair Practices Code | Utkarsh Finance",
    description:
      "Utkarsh Finance Service disclosures aligned with RBI Fair Practices Code, Digital Lending Guidelines, Key Fact Statement (KFS), and cooling-off period norms.",
  },
};

function upsertMeta(selector, attributes) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(scriptId, schema) {
  const existing = document.getElementById(scriptId);
  if (!schema) {
    if (existing) existing.remove();
    return;
  }
  let script = existing;
  if (!script) {
    script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

function buildBreadcrumbSchema(pathname, pageTitle) {
  if (pathname === "/") return null;
  const cleanLabel = pageTitle.split("|")[0].trim();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: cleanLabel,
        item: `${SITE_URL}${pathname}`,
      },
    ],
  };
}

function buildLoanFaqSchema(product) {
  if (!product) return null;

  const docs = Array.isArray(product.eligibility?.documents)
    ? product.eligibility.documents.join("; ")
    : "PAN, Aadhaar, bank statements, and income proof.";

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What is the interest rate and APR for ${product.title} at Utkarsh Finance?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${product.title} interest rates range from ${product.rateSummary} (${product.aprSummary}, reducing balance). Processing fees are ${product.processingFee}. Final terms are disclosed upfront in the Key Fact Statement (KFS).`,
        },
      },
      {
        "@type": "Question",
        name: `What is the loan amount and repayment tenure for ${product.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Eligible applicants can avail ${product.title} amounts from ${product.amountSummary} with flexible repayment tenure of ${product.tenureSummary}.`,
        },
      },
      {
        "@type": "Question",
        name: `What is the eligibility criteria and minimum CIBIL score for ${product.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${product.eligibility?.ageAndEntity || ""} ${product.eligibility?.creditRequirement || `Minimum CIBIL score: ${product.minCibil}.`}`.trim(),
        },
      },
      {
        "@type": "Question",
        name: `What documents are required to apply for ${product.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Key documents required include: ${docs}.`,
        },
      },
    ],
  };
}

function buildLoanProductSchema(product, canonicalUrl) {
  if (!product) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: `${product.title} - Utkarsh Finance`,
    description: product.heroDesc || product.homeDesc,
    url: canonicalUrl,
    category: product.categoryValue || product.title,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    feesAndCommissionsSpecification: `Processing fee: ${product.processingFee}. Interest rate: ${product.rateSummary}. APR: ${product.aprSummary}.`,
  };
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith("/")
        ? pathname.slice(0, -1)
        : pathname;

    const slug = normalizedPath.replace(/^\//, "");
    const product = LOAN_PRODUCTS_BY_SLUG[slug];
    const staticMeta = STATIC_ROUTE_SEO[normalizedPath];

    let seo;
    let robots = DEFAULT_ROBOTS;

    if (staticMeta) {
      seo = staticMeta;
    } else if (product) {
      seo = {
        title: `${product.title} | Interest Rates, Eligibility & Apply | Utkarsh Finance`,
        description: `${product.shortTag} (${product.amountSummary}) with Utkarsh Finance. Interest rates ${product.rateSummary}, APR ${product.aprSummary}, tenure ${product.tenureSummary}, minimum ${product.minCibil}. Transparent KFS & RBI-aligned underwriting.`,
        keywords: `${product.title}, ${product.title} India, ${product.title} interest rate, ${product.title} eligibility, ${product.title} EMI calculator, apply ${product.title} online, best ${product.title} India, ${product.title} Uttar Pradesh, ${product.title} Gujarat, Utkarsh Finance, Utkarsh Finance Info`,
      };
    } else {
      seo = {
        title: "Page Not Found | Utkarsh Finance",
        description: STATIC_ROUTE_SEO["/"].description,
      };
      robots = "noindex, follow";
    }

    const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;

    document.title = seo.title;
    upsertLink("canonical", canonicalUrl);
    upsertMeta('meta[name="robots"]', { name: "robots", content: robots });
    upsertMeta('meta[name="description"]', {
      name: "description",
      content: seo.description,
    });
    if (seo.keywords) {
      upsertMeta('meta[name="keywords"]', {
        name: "keywords",
        content: seo.keywords,
      });
    }

    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: seo.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: seo.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: "og:url",
      content: canonicalUrl,
    });
    upsertMeta('meta[property="og:image"]', {
      property: "og:image",
      content: DEFAULT_IMAGE,
    });

    upsertMeta('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: seo.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: seo.description,
    });

    upsertJsonLd(
      "seo-breadcrumb-jsonld",
      buildBreadcrumbSchema(normalizedPath, seo.title),
    );
    upsertJsonLd("seo-faq-jsonld", buildLoanFaqSchema(product));
    upsertJsonLd(
      "seo-product-jsonld",
      buildLoanProductSchema(product, canonicalUrl),
    );
  }, [pathname]);

  return null;
}
