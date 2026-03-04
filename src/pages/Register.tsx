import * as React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, AlertCircle } from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";
import { useAuth } from "@/auth/AuthContext";
import { AuthLayout } from "@/components/auth/AuthLayout";

const schema = z
  .object({
    name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
    email: z.string().email("Email inválido"),
    password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
    confirmPassword: z.string().min(6, "Confirme sua senha"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "As senhas não conferem",
    path: ["confirmPassword"],
  });

type Values = z.infer<typeof schema>;

export default function Register() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const [registerError, setRegisterError] = React.useState<string | null>(null);

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Limpar erro ao digitar
  React.useEffect(() => {
    const subscription = form.watch(() => {
      if (registerError) {
        setRegisterError(null);
        toast.dismiss("register-error");
      }
    });
    return () => subscription.unsubscribe();
  }, [form.watch, registerError]);

  const onSubmit = React.useCallback(
    async (values: Values) => {
      setRegisterError(null);
      toast.dismiss("register-error");

      try {
        await auth.signUp(values.name, values.email, values.password);
        toast.success("Conta criada com sucesso! Faça login para continuar.", {
          duration: 5000,
          closeButton: true,
        });
        navigate("/login");
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Falha ao cadastrar. Tente novamente.";
        setRegisterError(msg);
        
        toast.error(msg, {
          id: "register-error",
          duration: 10000,
          closeButton: true,
        });
      }
    },
    [auth, navigate],
  );

  const isLoading = form.formState.isSubmitting || auth.status === "loading";

  return (
    <AuthLayout 
      title="Criar conta" 
      subtitle="Junte-se a nós para começar sua jornada"
    >
      {/* Inline Error Banner */}
      {registerError && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/5 border border-red-500/20 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-900 dark:text-red-200 leading-tight">
              {registerError}
            </p>
          </div>
          <button 
            type="button"
            onClick={() => setRegisterError(null)} 
            className="text-red-500 hover:text-red-700 transition-colors p-1 rounded-md hover:bg-red-500/10"
          >
            <span className="sr-only">Fechar</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80 font-medium">Nome</FormLabel>
                <FormControl>
                  <Input 
                    autoComplete="name" 
                    placeholder="Seu nome completo" 
                    className="h-11 rounded-xl bg-muted/30 border-black/10 focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:border-gold/40 transition-all placeholder:text-muted-foreground/40"
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80 font-medium">Email</FormLabel>
                <FormControl>
                  <Input 
                    type="email" 
                    autoComplete="email" 
                    placeholder="seu@email.com" 
                    className="h-11 rounded-xl bg-muted/30 border-black/10 focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:border-gold/40 transition-all placeholder:text-muted-foreground/40"
                    {...field} 
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80 font-medium">Senha</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="••••••••"
                      className="h-11 rounded-xl pr-10 bg-muted/30 border-black/10 focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:border-gold/40 transition-all placeholder:text-muted-foreground/40"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-foreground transition-colors p-1.5 rounded-lg hover:bg-muted/50"
                      aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground/80 font-medium">Confirmar senha</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="••••••••"
                      className="h-11 rounded-xl pr-10 bg-muted/30 border-black/10 focus-visible:ring-2 focus-visible:ring-gold/30 focus-visible:border-gold/40 transition-all placeholder:text-muted-foreground/40"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-foreground transition-colors p-1.5 rounded-lg hover:bg-muted/50"
                      aria-label={showConfirmPassword ? "Ocultar senha" : "Mostrar senha"}
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            className="w-full h-12 rounded-xl text-base font-medium shadow-lg shadow-gold/10 hover:shadow-gold/20 transition-all bg-primary hover:bg-primary/90 mt-4" 
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Criando conta...
              </>
            ) : (
              "Criar conta"
            )}
          </Button>

          <div className="text-center space-y-5 pt-2">
            {/* Security Note */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground/60 select-none py-1">
              <Lock className="w-3 h-3" />
              <span>Seus dados são protegidos e seguros</span>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Ou</span>
              </div>
            </div>

            <div className="text-sm text-muted-foreground">
              Já tem conta?{" "}
              <Link to="/login" className="font-semibold text-foreground hover:text-gold transition-colors">
                Entrar
              </Link>
            </div>
          </div>
        </form>
      </Form>
    </AuthLayout>
  );
}
