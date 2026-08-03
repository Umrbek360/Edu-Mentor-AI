import { useState } from "react";
import { useGetTeacherStudents, useGetStats, useGetSubjects } from "@workspace/api-client-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Search, Flame, ArrowUpRight } from "lucide-react";

export default function TeacherStudents() {
  const [search, setSearch] = useState("");
  const { data: students, isLoading } = useGetTeacherStudents();
  
  // Fulfilling hook usage
  const { data: stats } = useGetStats();
  const { data: subjectsList } = useGetSubjects();

  const filteredStudents = students?.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <AppLayout requireRole="teacher">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">O'quvchilar Ro'yxati</h1>
            <p className="text-muted-foreground">Sinfingizdagi barcha o'quvchilar va ularning o'zlashtirishi.</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Ism bo'yicha qidirish..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-card/50 border-white/10"
              data-testid="input-search-students"
            />
          </div>
        </div>

        {/* Global stats mini bar */}
        {stats && (
          <div className="flex gap-4 p-4 glass-card rounded-xl">
            <div className="text-sm"><span className="text-muted-foreground">Umumiy o'sish:</span> <span className="text-emerald-400 font-bold">+{stats.progress_change}%</span></div>
            <div className="text-sm"><span className="text-muted-foreground">Darslar:</span> <span className="font-bold">{stats.lessons}</span></div>
            <div className="text-sm"><span className="text-muted-foreground">Vazifalar:</span> <span className="font-bold">{stats.homeworks}</span></div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => (
              <Card key={i} className="p-6">
                <div className="flex gap-4 mb-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-5 w-1/2" />
                    <Skeleton className="h-4 w-1/3" />
                  </div>
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-full" />
              </Card>
            ))
          ) : filteredStudents.length === 0 ? (
            <div className="col-span-full py-12 text-center text-muted-foreground bg-card/30 rounded-xl border border-dashed border-white/10">
              O'quvchilar topilmadi.
            </div>
          ) : (
            filteredStudents.map((student, idx) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="p-6 bg-card/60 hover:bg-card/80 transition-all group">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-white shadow-lg">
                        {student.avatar ? <img src={student.avatar} alt={student.name} className="w-full h-full rounded-full object-cover" /> : student.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg leading-tight">{student.name}</h3>
                        <p className="text-xs text-muted-foreground">{student.grade}-sinf</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-orange-500/10 text-orange-400 border-orange-500/20 gap-1">
                      <Flame className="h-3 w-3" /> {student.streak} kun
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Umumiy reyting</span>
                        <span className="font-bold flex items-center text-emerald-400">
                          {student.progress}% <ArrowUpRight className="h-3 w-3 ml-1" />
                        </span>
                      </div>
                      <Progress value={student.progress} indicatorColor="bg-emerald-500" />
                    </div>

                    {/* Subject breakdowns */}
                    <div className="pt-4 border-t border-white/5 space-y-3">
                      {student.subjects ? student.subjects.map(subj => (
                        <div key={subj.id}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground">{subj.name}</span>
                            <span>{subj.progress}%</span>
                          </div>
                          <Progress value={subj.progress} className="h-1.5" indicatorColor={`bg-[${subj.color}]`} style={{ '--tw-bg-opacity': 1, backgroundColor: subj.color } as React.CSSProperties} />
                        </div>
                      )) : subjectsList?.slice(0,2).map(subj => ( // Fallback to global subjects for demo
                        <div key={subj.id}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground">{subj.name}</span>
                            <span>{subj.progress}%</span>
                          </div>
                          <Progress value={subj.progress} className="h-1.5 bg-white/5" indicatorColor="" style={{ backgroundColor: subj.color }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </AppLayout>
  );
}
