import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CatalogBrowser from "@/components/CatalogBrowser";

export const metadata = {
  title: "Bicycle Catalog | CYCLE HUB",
  description: "Explore the CYCLE HUB bicycle collection. Search bicycles, browse categories and check live availability."
};

export default function CatalogPage() {
  return <><Header /><CatalogBrowser /><Footer /></>;
}
