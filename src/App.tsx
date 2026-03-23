import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Dashboard } from './pages/Dashboard';
import { NewInspection } from './pages/NewInspection';
import { ActiveInspection } from './pages/ActiveInspection';
import { Intelligence } from './pages/Intelligence';
import { useInspections } from './hooks/useInspections';

export default function App() {
  const {
    inspections,
    createInspection,
    updateItem,
    completeInspection,
    removeInspection,
    getInspection,
  } = useInspections();

  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                inspections={inspections}
                onDelete={removeInspection}
              />
            }
          />
          <Route
            path="/inspect"
            element={
              <NewInspection
                onCreate={(siteId, inspectorId, category) => {
                  const insp = createInspection(siteId, inspectorId, category);
                  return { id: insp.id };
                }}
              />
            }
          />
          <Route
            path="/inspection/:id"
            element={
              <ActiveInspection
                getInspection={getInspection}
                onUpdateItem={updateItem}
                onComplete={completeInspection}
              />
            }
          />
          <Route
            path="/intelligence"
            element={<Intelligence inspections={inspections} />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
