import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ProgressProvider } from './hooks/useProgress';
import { DashboardPage } from './pages/DashboardPage';
import { DiagramGalleryPage } from './pages/DiagramGalleryPage';
import { DrillRunnerPage } from './pages/DrillRunnerPage';
import { SettingsPage } from './pages/SettingsPage';
import { SlideViewerPage } from './pages/SlideViewerPage';

export const App: React.FC = () => {
  return (
    <ProgressProvider>
      <HashRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/slides" element={<SlideViewerPage />} />
            <Route path="/slides/:chapterId" element={<SlideViewerPage />} />
            <Route path="/slides/:chapterId/:slideId" element={<SlideViewerPage />} />
            <Route path="/drills" element={<DrillRunnerPage />} />
            <Route path="/drills/:drillId" element={<DrillRunnerPage />} />
            <Route path="/diagrams" element={<DiagramGalleryPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </HashRouter>
    </ProgressProvider>
  );
};

export default App;
