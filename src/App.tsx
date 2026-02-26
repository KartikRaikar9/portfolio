import { HeroSection } from './components/HeroSection';
import { ProjectsBento } from './components/ProjectsBento';

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <HeroSection />
      <ProjectsBento />
    </div>
  );
}

export default App;
