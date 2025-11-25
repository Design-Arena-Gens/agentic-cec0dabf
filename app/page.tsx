"use client";
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import Card from '@/components/Card';
import Progress from '@/components/Progress';
import Notification from '@/components/Notification';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { HeartPulse, Moon, Sun, Dumbbell, Flame, GraduationCap, BookOpenCheck } from 'lucide-react';
import { useMemo } from 'react';

export default function Page() {
  const [biometrics, setBiometrics] = useLocalStorage('biometrics', { heartRate: 72, systolic: 120, diastolic: 80, sleep: 7 });
  const [fitness, setFitness] = useLocalStorage('fitness', { weeklyWorkouts: 3, goal: 4 });
  const [nutrition, setNutrition] = useLocalStorage('nutrition', { calories: 1800, target: 2200, water: 6 });
  const [education, setEducation] = useLocalStorage('education', { coursesDone: 2, total: 8 });
  const [path, setPath] = useLocalStorage('learning_path', { current: 40 });

  const sleepBadge = useMemo(() => biometrics.sleep >= 7 ? '???' : '???? ????', [biometrics.sleep]);

  return (
    <div className="container-ramy">
      <Header />
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        <div className="sm:col-span-3 order-2 sm:order-1"><Sidebar /></div>
        <main className="sm:col-span-9 order-1 sm:order-2 space-y-4">
          <section id="alerts" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Notification message="?????: ???? ??? ??? ????" />
            <Notification message="???? ?????? ??????? ??? ??????" />
          </section>

          <section id="health" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card title="???????? ???????">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300"><HeartPulse className="h-4 w-4"/> ???</div>
                  <div className="text-2xl font-bold mt-1">{biometrics.heartRate} bpm</div>
                  <input type="range" min={40} max={160} value={biometrics.heartRate} className="mt-3 w-full"
                    onChange={e => setBiometrics({ ...biometrics, heartRate: Number(e.target.value) })} />
                </div>
                <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                  <div className="text-blue-700 dark:text-blue-300">?????: {biometrics.systolic}/{biometrics.diastolic}</div>
                  <div className="flex gap-2 mt-2">
                    <input className="card px-3 py-2 w-full" type="number" value={biometrics.systolic} onChange={e=>setBiometrics({ ...biometrics, systolic: Number(e.target.value) })} />
                    <input className="card px-3 py-2 w-full" type="number" value={biometrics.diastolic} onChange={e=>setBiometrics({ ...biometrics, diastolic: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="col-span-2 p-4 rounded-xl bg-violet-50 dark:bg-violet-900/20">
                  <div className="flex items-center gap-2 text-violet-700 dark:text-violet-300"><Moon className="h-4 w-4"/> ????? ?????? ???????</div>
                  <div className="flex items-center justify-between mt-1">
                    <div className="text-2xl font-bold">{biometrics.sleep} ?</div>
                    <span className="text-sm">{sleepBadge}</span>
                  </div>
                  <input type="range" min={0} max={12} value={biometrics.sleep} className="mt-3 w-full" onChange={e=>setBiometrics({ ...biometrics, sleep: Number(e.target.value) })} />
                </div>
              </div>
            </Card>
            <Card title="??? ????????" footer={<div className='flex items-center gap-3'>
              <button className='btn btn-primary' onClick={()=>setFitness(f=>({ ...f, weeklyWorkouts: Math.min(f.weeklyWorkouts+1, f.goal) }))}>??? ?????</button>
              <button className='btn btn-ghost' onClick={()=>setFitness({ weeklyWorkouts: 0, goal: fitness.goal })}>?????</button>
            </div>}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Dumbbell className="h-4 w-4"/> ?????? ??? ???????</span>
                  <span>{fitness.weeklyWorkouts}/{fitness.goal}</span>
                </div>
                <Progress value={(fitness.weeklyWorkouts/fitness.goal)*100} />
                <ul className="grid grid-cols-2 gap-2 text-sm">
                  <li className="card p-3">??? ?????</li>
                  <li className="card p-3">??? ?????</li>
                  <li className="card p-3">?????? 30 ?????</li>
                  <li className="card p-3">????/?????</li>
                </ul>
              </div>
            </Card>
          </section>

          <section id="nutrition" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card title="??????? ????????">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><Flame className="h-4 w-4"/> ??????? ?????</span>
                  <span>{nutrition.calories}/{nutrition.target} ?.?</span>
                </div>
                <Progress value={(nutrition.calories/nutrition.target)*100} />
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <button className="btn btn-ghost" onClick={()=>setNutrition(n=>({ ...n, calories: n.calories+200 }))}>+ 200</button>
                  <button className="btn btn-ghost" onClick={()=>setNutrition(n=>({ ...n, calories: Math.max(0, n.calories-100) }))}>- 100</button>
                  <button className="btn btn-ghost" onClick={()=>setNutrition(n=>({ ...n, water: n.water+1 }))}>+ ??? ???</button>
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">??? ?????: {nutrition.water} ?????</div>
              </div>
            </Card>
            <Card title="????? ??????">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="card p-3">????: ????? + ????? + ?????</div>
                <div className="card p-3">????: ???? ???? + ????</div>
                <div className="card p-3">????: ??????</div>
                <div className="card p-3">????: ??? + ????</div>
              </div>
            </Card>
          </section>

          <section id="education" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card title="???? ??????">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><GraduationCap className="h-4 w-4"/> ????? ???????</span>
                  <span>{education.coursesDone}/{education.total}</span>
                </div>
                <Progress value={(education.coursesDone/education.total)*100} />
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <button className="btn btn-primary" onClick={()=>setEducation(e=>({ ...e, coursesDone: Math.min(e.total, e.coursesDone+1) }))}>????? ?????</button>
                  <button className="btn btn-ghost" onClick={()=>setEducation(e=>({ ...e, coursesDone: 0 }))}>?????</button>
                </div>
                <ul className="grid grid-cols-2 gap-2">
                  <li className="card p-3">??????? ???????</li>
                  <li className="card p-3">????? ???????</li>
                  <li className="card p-3">????? ?????</li>
                  <li className="card p-3">?????? ??????</li>
                </ul>
              </div>
            </Card>
            <Card title="???? ?????? ????">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><BookOpenCheck className="h-4 w-4"/> ???? ???????</span>
                  <span>{path.current}%</span>
                </div>
                <Progress value={path.current} />
                <input type="range" min={0} max={100} value={path.current} className="w-full"
                  onChange={e=>setPath({ current: Number(e.target.value) })} />
                <div className="text-sm text-gray-500 dark:text-gray-400">????? ?? ?????? ?????? ?????????</div>
              </div>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}
