import { useGetAdminKpis, useGetAdminActivity, useGetAdminResources } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Users, GraduationCap, Building2, CreditCard, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";

export default function AdminDashboard() {
  const { data: kpis, isLoading: kpisLoading } = useGetAdminKpis();
  const { data: activity, isLoading: activityLoading } = useGetAdminActivity();
  const { data: resources, isLoading: resourcesLoading } = useGetAdminResources();

  return (
    <AppLayout requireRole="admin">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Platforma Analitikasi</h1>
          <p className="text-muted-foreground">EduMentor AI tizimining umumiy ko'rsatkichlari.</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KpiCard 
            title="Foydalanuvchilar" 
            value={kpis?.total_users} 
            change={kpis?.users_change} 
            icon={<Users className="text-primary" />} 
            delay={0.1} 
            loading={kpisLoading}
          />
          <KpiCard 
            title="O'quvchilar" 
            value={kpis?.students} 
            change={kpis?.students_change} 
            icon={<GraduationCap className="text-secondary" />} 
            delay={0.2} 
            loading={kpisLoading}
          />
          <KpiCard 
            title="Maktablar" 
            value={kpis?.schools} 
            change={kpis?.schools_change} 
            icon={<Building2 className="text-emerald-400" />} 
            delay={0.3} 
            loading={kpisLoading}
          />
          <KpiCard 
            title="To'lovlar" 
            value={kpis ? `$${kpis.revenue_usd}` : undefined} 
            change={kpis?.revenue_change} 
            icon={<CreditCard className="text-accent" />} 
            delay={0.4} 
            loading={kpisLoading}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <Card className="col-span-1 lg:col-span-2 p-6 bg-card/60">
            <h2 className="text-xl font-display font-semibold mb-6">Faollik (So'nggi 7 kun)</h2>
            <div className="h-[350px] w-full">
              {activityLoading ? (
                <Skeleton className="h-full w-full rounded-xl" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activity}>
                    <defs>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                      itemStyle={{ color: 'white' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="active_users" 
                      name="Faol foydalanuvchilar"
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3} 
                      dot={false}
                      activeDot={{ r: 6, fill: 'hsl(var(--primary))', stroke: 'white', strokeWidth: 2 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="new_users" 
                      name="Yangi foydalanuvchilar"
                      stroke="hsl(var(--secondary))" 
                      strokeWidth={3} 
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </Card>

          {/* Resources Bar Chart */}
          <Card className="p-6 bg-card/60">
            <h2 className="text-xl font-display font-semibold mb-6">Resurslar Yuklanishi</h2>
            <div className="h-[350px] w-full">
              {resourcesLoading ? (
                <Skeleton className="h-full w-full rounded-xl" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={resources} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={80} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{ fill: 'hsl(var(--white)/0.05)' }}
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                      {resources?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

function KpiCard({ title, value, change, icon, delay, loading }: { title: string, value?: string | number, change?: number, icon: React.ReactNode, delay: number, loading: boolean }) {
  const isPositive = (change || 0) > 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="p-6 bg-card/60 hover:bg-card/80 transition-colors relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
        <p className="text-sm font-medium text-muted-foreground mb-4 relative z-10">{title}</p>
        <div>
          {loading || value === undefined ? (
            <Skeleton className="h-8 w-24 mb-2" />
          ) : (
            <div className="flex items-end gap-3 relative z-10">
              <h3 className="text-3xl font-display font-bold">{value}</h3>
              {change !== undefined && (
                <div className={`flex items-center text-sm font-medium mb-1 ${isPositive ? 'text-emerald-400' : 'text-destructive'}`}>
                  {isPositive ? <ArrowUpRight className="h-4 w-4 mr-0.5" /> : <ArrowDownRight className="h-4 w-4 mr-0.5" />}
                  {Math.abs(change)}%
                </div>
              )}
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
