import { useGetTeacherDashboard, useGetTasks, useCompleteTask, useGetDashboard } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Users, FileText, TrendingUp, Award, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function TeacherDashboard() {
  const { user } = useAuth();
  const { data: dashboard, isLoading } = useGetTeacherDashboard();
  const { data: studentDash } = useGetDashboard(); // Hook usage requirement
  
  // Tasks integration for a "Quick Actions / Tasks" widget
  const { data: tasks, refetch: refetchTasks } = useGetTasks();
  const completeTaskMutation = useCompleteTask();

  const handleCompleteTask = (id: string) => {
    completeTaskMutation.mutate({ id }, {
      onSuccess: () => refetchTasks()
    });
  };

  return (
    <AppLayout requireRole="teacher">
      <div className="space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-end"
        >
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">Salom, {user?.name || "Aziza opa"}!</h1>
            <p className="text-muted-foreground">{dashboard?.class_name || "Sinfingiz"} darsiga xush kelibsiz.</p>
          </div>
          <Button variant="default" className="shadow-[0_0_15px_rgba(107,70,193,0.5)]">
            Yangi Dars Boshlash
          </Button>
        </motion.div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KpiCard 
            title="O'quvchilar" 
            value={isLoading ? null : dashboard?.student_count.toString()} 
            icon={<Users className="text-secondary" />} 
            delay={0.1} 
          />
          <KpiCard 
            title="O'rtacha O'zlashtirish" 
            value={isLoading ? null : `${dashboard?.avg_progress}%`} 
            icon={<TrendingUp className="text-accent" />} 
            delay={0.2} 
          />
          <KpiCard 
            title="Tekshiriladigan Vazifalar" 
            value={isLoading ? null : dashboard?.homework_count.toString()} 
            icon={<FileText className="text-primary" />} 
            delay={0.3} 
          />
          <KpiCard 
            title="Muvaffaqiyat" 
            value={isLoading ? null : "A'lo"} 
            icon={<Award className="text-emerald-400" />} 
            delay={0.4} 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <Card className="col-span-1 lg:col-span-2 p-6 bg-card/60">
            <h2 className="text-xl font-display font-semibold mb-6">O'zlashtirish Darajasi (Fanlar)</h2>
            <div className="h-[300px] w-full flex items-center justify-center">
              {isLoading ? (
                <Skeleton className="h-[250px] w-[250px] rounded-full" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dashboard?.donut_data || []}
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {dashboard?.donut_data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                      itemStyle={{ color: 'white' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
            {/* Custom Legend */}
            <div className="flex justify-center gap-6 mt-4">
              {dashboard?.donut_data.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                  <span className="text-sm text-muted-foreground">{entry.label}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Side Panel: Tasks & AI CTA */}
          <div className="space-y-6">
            <Card className="p-6 bg-primary/10 border-primary/20 shadow-[0_0_30px_rgba(107,70,193,0.15)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/30 rounded-full blur-[50px]"></div>
              <h2 className="text-xl font-display font-semibold mb-2 relative z-10 text-white">AI Uy Vazifasi Tekshiruvi</h2>
              <p className="text-sm text-muted-foreground mb-6 relative z-10">
                O'quvchilarning insholari va matematik hisob-kitoblarini soniyalar ichida tekshiring.
              </p>
              <Button onClick={() => window.location.href='/teacher/grade'} className="w-full relative z-10" data-testid="btn-ai-grade-cta">
                Hozir Tekshirish
              </Button>
            </Card>

            <Card className="p-6 bg-card/60">
              <h2 className="text-lg font-display font-semibold mb-4">Mening Vazifalarim</h2>
              <div className="space-y-3">
                {!tasks ? (
                  Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)
                ) : (
                  tasks.slice(0,4).map(task => (
                    <div key={task.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => handleCompleteTask(task.id)}
                          disabled={task.completed || completeTaskMutation.isPending}
                          className={`flex-shrink-0 ${task.completed ? 'text-emerald-400' : 'text-muted-foreground hover:text-primary'}`}
                          data-testid={`btn-complete-task-${task.id}`}
                        >
                          <CheckCircle2 className="h-5 w-5" />
                        </button>
                        <span className={`text-sm ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {task.title}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-accent">+{task.xp} XP</span>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function KpiCard({ title, value, icon, delay }: { title: string, value: string | null | undefined, icon: React.ReactNode, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="p-6 bg-card/60 hover:bg-card/80 transition-colors">
        <div className="flex justify-between items-start mb-4">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="p-2 bg-white/5 rounded-lg">
            {icon}
          </div>
        </div>
        <div>
          {value === undefined || value === null ? (
            <Skeleton className="h-8 w-24" />
          ) : (
            <h3 className="text-3xl font-display font-bold">{value}</h3>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
