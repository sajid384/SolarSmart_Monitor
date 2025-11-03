import { MainNav } from "@/components/layout/main-nav";
import { ProtectedRoute } from "@/components/auth/protected-route";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <MainNav>{children}</MainNav>
    </ProtectedRoute>
  );
}
