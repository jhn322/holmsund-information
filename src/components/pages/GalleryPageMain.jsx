import { useEffect } from "react";
import { CategoryPage } from "../layouts/EditorialPage";
import { setDocumentTitle } from "../utils/setDocumentTitle";
export default function GalleryPageMain() {
  useEffect(() => { setDocumentTitle("Galleri"); }, []);
  return <CategoryPage path="/galleri" />;
}
