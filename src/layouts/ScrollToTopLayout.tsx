import { useScrollToTop } from "@/hooks/useScrollToTop";

interface ScrollToTopLayoutProps {
  children: React.ReactNode;
}

export function ScrollToTopLayout({ children }: ScrollToTopLayoutProps) {
  useScrollToTop();

  return <>{children}</>;
}
