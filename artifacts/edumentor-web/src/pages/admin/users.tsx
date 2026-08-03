import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Users, Construction } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminUsers() {
  return (
    <AppLayout requireRole="admin">
      <div className="h-[80vh] flex flex-col items-center justify-center relative">
        {/* Glow behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-md"
        >
          <Card className="p-10 bg-card/60 backdrop-blur-xl border-primary/20 text-center flex flex-col items-center shadow-[0_0_50px_rgba(107,70,193,0.15)]">
            <div className="relative mb-6">
              <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
              <div className="h-20 w-20 bg-card border border-primary/30 rounded-full flex items-center justify-center relative z-10">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <div className="absolute -bottom-2 -right-2 h-8 w-8 bg-secondary rounded-full flex items-center justify-center border-2 border-card z-20">
                <Construction className="h-4 w-4 text-white" />
              </div>
            </div>
            
            <h2 className="text-2xl font-display font-bold text-white mb-2">Foydalanuvchilar</h2>
            <p className="text-muted-foreground leading-relaxed">
              Bu sahifa tez orada ishga tushadi. Administratorlar bu yerdan barcha o'qituvchi va o'quvchilarni boshqarishlari mumkin bo'ladi.
            </p>
          </Card>
        </motion.div>
      </div>
    </AppLayout>
  );
}
