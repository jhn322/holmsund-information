import { useEffect } from "react";
import { CategoryPage } from "../layouts/EditorialPage";
import { setDocumentTitle } from "../utils/setDocumentTitle";
export default function DiscoverPageMain() {
  useEffect(() => { setDocumentTitle("Utforska"); }, []);
  return <CategoryPage path="/utforska" />;
}
