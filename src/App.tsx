import Hero from "./components/Hero";
import World from "./components/World";
import Raids from "./components/Raids";
import Characters from "./components/Characters";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans selection:bg-red-500/30 selection:text-red-200">
      <Hero />
      <World />
      <Raids />
      <Characters />
      <footer className="bg-zinc-950 py-12 text-center border-t border-zinc-900">
        <p className="text-zinc-600 font-mono text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} ARC. Restricted Access. Database Record.
        </p>
      </footer>
    </div>
  );
}
