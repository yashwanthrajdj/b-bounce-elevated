import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { WhyUs } from "@/components/site/WhyUs";
import { Services } from "@/components/site/Services";
import { Pricing } from "@/components/site/Pricing";
import { Offers } from "@/components/site/Offers";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { About } from "@/components/site/About";
import { Team } from "@/components/site/Team";
import { Booking } from "@/components/site/Booking";
import { LocationContact } from "@/components/site/LocationContact";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { SALON, MAP_QUERY } from "@/lib/site-data";

const TITLE = "B Bounce Unisex Salon | Best Hair & Beauty Salon in Malur";
const DESCRIPTION =
  "Premium Hair Cut, Hair Spa, Hair Coloring, Beard Styling, Facial, Bridal Makeup & Beauty Services in Malur, Karnataka. Book on WhatsApp.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Salon Malur, Best Salon Malur, Hair Salon Malur, Beauty Parlour Malur, Unisex Salon Malur, Hair Spa Malur, Hair Cut Malur",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HairSalon",
          name: SALON.name,
          description: DESCRIPTION,
          telephone: SALON.phoneDial,
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Site No.3, Above Poorvika Mobiles, Opp Honda Stadium, Adarsh Nagar",
            addressLocality: "Malur",
            addressRegion: "Karnataka",
            postalCode: "563130",
            addressCountry: "IN",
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
              opens: "09:00",
              closes: "21:00",
            },
          ],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: String(SALON.rating),
            reviewCount: String(SALON.clients),
          },
          hasMap: `https://www.google.com/maps?q=${MAP_QUERY}`,
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <h1 className="sr-only">
          B Bounce Unisex Salon — best hair and beauty salon in Malur, Karnataka
        </h1>
        <Hero />
        <WhyUs />
        <Services />
        <Pricing />
        <Offers />
        <Gallery />
        <Testimonials />
        <About />
        <Team />
        <Booking />
        <LocationContact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
