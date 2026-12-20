import { FloatingActions } from "./FloatingActions";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";
import { SiteBackdrop } from "./SiteBackdrop";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { BriefModalProvider } from "@/components/landing/BriefModalProvider";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <BriefModalProvider>
    <div className="site-shell relative flex min-h-full flex-1 flex-col">
      <ScrollToTop />
      <SiteBackdrop />
      <Header />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
      <FloatingActions />
      <ChatWidget />
    </div>
    </BriefModalProvider>
  );
}
