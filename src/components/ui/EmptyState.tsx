import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface EmptyStateProps {
    icon?: LucideIcon;
    title: string;
    description?: string;
    action?: React.ReactNode;
    className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
                "flex flex-col items-center justify-center p-8 text-center",
                "bg-card/30 backdrop-blur-sm rounded-2xl border border-border/50",
                "min-h-[200px]",
                className
            )}
        >
            {Icon && (
                <div className="mb-4 p-4 rounded-full bg-gold/10 text-gold-light ring-1 ring-gold/20">
                    <Icon className="w-8 h-8 opacity-80" />
                </div>
            )}
            <h3 className="text-xl font-serif text-foreground mb-2">{title}</h3>
            {description && (
                <p className="text-sm text-muted-foreground max-w-[250px] mb-6 leading-relaxed">
                    {description}
                </p>
            )}
            {action && (
                <div>
                    {action}
                </div>
            )}
        </motion.div>
    );
}
