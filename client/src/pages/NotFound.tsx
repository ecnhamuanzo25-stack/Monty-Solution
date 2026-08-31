import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, Home } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  const handleGoHome = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0a0a0f] text-slate-100">
      <Card className="w-full max-w-lg mx-4 shadow-[0_0_20px_rgba(0,180,255,0.15)] border border-[#00B4FF]/20 bg-[#12121a]">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-[#00B4FF]/20 rounded-full animate-pulse blur-md" />
              <AlertCircle className="relative h-16 w-16 text-[#00B4FF]" />
            </div>
          </div>

          <h1 className="text-4xl font-space-grotesk font-bold text-white mb-2">404</h1>

          <h2 className="text-xl font-inter font-semibold text-slate-300 mb-4">
            Página não encontrada
          </h2>

          <p className="text-slate-400 mb-8 leading-relaxed font-inter">
            A página que procura não existe.
            <br />
            Pode ter sido movida ou apagada.
          </p>

          <div className="mb-8">
            <span className="text-[#00B4FF] font-jetbrains-mono tracking-wider text-sm font-semibold uppercase">
              Monty Solution
            </span>
          </div>

          <div
            id="not-found-button-group"
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Button
              onClick={handleGoHome}
              className="bg-[#00B4FF] hover:bg-[#00B4FF]/80 text-[#0a0a0f] font-bold px-6 py-2.5 rounded-lg transition-all duration-200 shadow-[0_0_15px_rgba(0,180,255,0.3)] hover:shadow-[0_0_25px_rgba(0,180,255,0.5)]"
            >
              <Home className="w-4 h-4 mr-2" />
              Voltar ao Início
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
