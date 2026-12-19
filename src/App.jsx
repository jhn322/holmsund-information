import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SiteShell from "./components/common/SiteShell";
import { WeatherProvider } from "./components/common/WeatherContext";
import { categories } from "./components/data/PlaceCatalog";

const pageModules = import.meta.glob("./components/pages/*.jsx");
const pages = Object.fromEntries(Object.entries(pageModules).map(([path, load]) => [
  path.split("/").pop().replace(".jsx", ""), lazy(load),
]));
const pagePrefixes = ["DiscoverPage", "ActivityPage", "GalleryPage"];
const specialPages = [
  ["/", "HomePage"], ["/utforska", "DiscoverPageMain"],
  ["/aktiviteter", "ActivityPageMain"], ["/galleri", "GalleryPageMain"],
  ["/vader", "WeatherPage"], ["/kartor", "MapPage"], ["/om-oss", "AboutUsPage"],
  ["/cookiepolicy", "CookiesPage"], ["/anvandarvillkor", "TermsOfServicePage"],
];

export default function App() {
  return <BrowserRouter>
    <WeatherProvider>
    <SiteShell>
      <Suspense fallback={<main className="page-width loading-page" id="content" role="status">Laddar sidan…</main>}>
        <Routes>
          {specialPages.map(([path, name]) => {
            const Page = pages[name];
            return <Route key={path} path={path} element={<Page />} />;
          })}
          {categories.flatMap((group, groupIndex) => group.items.map((item, index) => {
            const Page = pages[pagePrefixes[groupIndex] + (index + 1)];
            return <Route key={item.path} path={item.path} element={<Page />} />;
          }))}
          <Route path="*" element={<pages.MissingPage />} />
        </Routes>
      </Suspense>
    </SiteShell>
    </WeatherProvider>
  </BrowserRouter>;
}
