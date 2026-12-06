import { useEffect } from "react";
import { siteConfig } from "../data/siteData";

const SEOHead = ({
  title,
  description,
  keywords,
  canonicalPath = "/",
  image,
  serviceSchema = null,
}) => {
  useEffect(() => {
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}${canonicalPath}`;
    const finalTitle = title || siteConfig.seo.defaultTitle;
    const finalDesc = description || siteConfig.seo.defaultDescription;
    const finalKeywords = keywords || siteConfig.seo.keywords.join(", ");

    // 1. Update Document Title
    document.title = finalTitle;

    // Helper to create or update <meta> tags
    const setMetaTag = (attrName, attrValue, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    // 2. Standard SEO Meta Tags
    setMetaTag("name", "description", finalDesc);
    setMetaTag("name", "keywords", finalKeywords);
    setMetaTag("name", "robots", "index, follow");

    // 3. Open Graph (Facebook / WhatsApp Link Preview)
    setMetaTag("property", "og:type", serviceSchema ? "article" : "website");
    setMetaTag("property", "og:site_name", siteConfig.brandName);
    setMetaTag("property", "og:title", finalTitle);
    setMetaTag("property", "og:description", finalDesc);
    setMetaTag("property", "og:url", fullUrl);
    if (image) {
      setMetaTag("property", "og:image", image);
    }

    // 4. Twitter Card Tags
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", finalTitle);
    setMetaTag("name", "twitter:description", finalDesc);
    if (image) {
      setMetaTag("name", "twitter:image", image);
    }

    // 5. Canonical Link Tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", fullUrl);

    // 6. Dynamic Service JSON-LD Schema for Google Rich Results
    const scriptId = "dynamic-service-jsonld";
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    if (serviceSchema) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: serviceSchema.title,
        serviceType: serviceSchema.category,
        description: finalDesc,
        url: fullUrl,
        image: image,
        provider: {
          "@type": "EmploymentAgency",
          name: siteConfig.brandName,
          telephone: siteConfig.phone,
          areaServed: [
            { "@type": "City", name: "Islamabad" },
            { "@type": "City", name: "Rawalpindi" },
          ],
        },
        areaServed: {
          "@type": "Place",
          name: "Islamabad & Rawalpindi, Pakistan",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.streetAddress,
          addressLocality: siteConfig.city,
          addressRegion: "Islamabad Capital Territory",
          postalCode: siteConfig.postalCode,
          addressCountry: "PK",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
      });
      document.head.appendChild(script);
    }

    return () => {
      const cleanupScript = document.getElementById(scriptId);
      if (cleanupScript) cleanupScript.remove();
    };
  }, [title, description, keywords, canonicalPath, image, serviceSchema]);

  return null;
};

export default SEOHead;
