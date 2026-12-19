import EditorialPage from "./EditorialPage";
export default function LayoutPage({ headerTitle, headerBackgroundImage, children }) {
  return <EditorialPage title={headerTitle} image={headerBackgroundImage}>{children}</EditorialPage>;
}
