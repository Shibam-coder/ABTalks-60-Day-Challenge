import React from 'react';
import { TopAppBar } from '../navigation/TopAppBar';
import { BottomNavBar } from '../navigation/BottomNavBar';

interface MainLayoutProps {
  children: React.ReactNode;
  showTopBar?: boolean;
  showBottomNav?: boolean;
  headerTitle?: string;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  showTopBar = true,
  showBottomNav = true,
  headerTitle,
}) => {
  return (
    <div className="w-full max-w-[390px] mx-auto min-h-screen relative overflow-x-hidden flex flex-col bg-background/50 md:shadow-2xl font-body-md text-on-background antialiased">
      {showTopBar && <TopAppBar title={headerTitle} />}
      <main className={`flex-grow flex flex-col ${showBottomNav ? 'pb-[100px]' : 'pb-8'}`}>
        {children}
      </main>
      {showBottomNav && <BottomNavBar />}
    </div>
  );
};
