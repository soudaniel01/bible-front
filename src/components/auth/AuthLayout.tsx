import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
}

export function AuthLayout({ children, title, subtitle, className }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
      {/* Texture overlay (optional, subtle noise) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat mix-blend-overlay"></div>
      
      {/* Ambient background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

      <Card className={cn("w-full max-w-[420px] border-black/5 shadow-xl shadow-black/5 rounded-3xl p-2 sm:p-4 bg-card/80 backdrop-blur-sm relative z-10", className)}>
        <CardHeader className="space-y-3 text-center pb-2">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-2 shadow-inner border border-gold/20">
            <img src={logo} alt="Mapa da Aliança" className="w-10 h-10 object-contain" />
          </div>
          <CardTitle className="text-2xl font-serif font-bold tracking-tight">{title}</CardTitle>
          {subtitle && (
            <CardDescription className="text-base text-muted-foreground">
              {subtitle}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="pt-6">
          {children}
        </CardContent>
      </Card>
    </div>
  );
}
