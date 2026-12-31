import { Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { RouteTransition } from '@/components/animation/MotionPrimitives';
import { ScrollManager } from '@/components/navigation/ScrollManager';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FBFF]">
      <ScrollManager />
      <Header />
      <main id="main-content" className="flex-1">
        <RouteTransition>
          <Outlet />
        </RouteTransition>
      </main>
      <Footer />
    </div>
  );
}
