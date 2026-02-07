import { ConversionCard } from "@/components/ConversionCard";
import { ThemeToggle } from "@/components/ThemeToggle";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <ConversionCard />
    </div>
  );
}

export default App;
