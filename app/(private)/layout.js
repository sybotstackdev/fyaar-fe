import Sidebar from "../components/Layout/Sidebar";

export default function PublicLayout({ children }) {
  return (
    <Sidebar>
      {children}
    </Sidebar>
  );
}
