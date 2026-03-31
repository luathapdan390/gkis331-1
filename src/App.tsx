/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, Shield, Crown, BookOpen, Palette, Compass, Heart, HandHelping, Laugh, Zap, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- CONFIGURATION ---
const BOT_TOKEN = '8260200134:AAFlf6xMu9DAYAKWDJVoLFczYRRzWVqijnY';
const CHAT_ID = '6789535208';

// --- DATA ---
const examData = [
  {
    part: 1,
    title: "PHẦN 1: TRẮC NGHIỆM (30 CÂU)",
    instruction: "Chọn đáp án đúng nhất (A, B, C hoặc D).",
    questions: [
      { id: 1, q: "We _______ each other since we left school.", options: ["A. haven't seen", "B. didn't see", "C. don't see", "D. won't see"], answer: "A" },
      { id: 2, q: "This is the first time I _______ this movie.", options: ["A. see", "B. saw", "C. have seen", "D. had seen"], answer: "C" },
      { id: 3, q: "I will tell him the news as soon as he _______.", options: ["A. will arrive", "B. arrives", "C. arrived", "D. is arriving"], answer: "B" },
      { id: 4, q: "You _______ always _______ your umbrella! (Phàn nàn)", options: ["A. are/losing", "B. do/lose", "C. have/lost", "D. were/losing"], answer: "A" },
      { id: 5, q: "The next train _______ at 9:00 tomorrow morning.", options: ["A. leaves", "B. is leaving", "C. will leave", "D. has left"], answer: "A" },
      { id: 6, q: "I _______ to the park often last summer.", options: ["A. go", "B. went", "C. have gone", "D. was going"], answer: "B" },
      { id: 7, q: "Up to now, we _______ five chapters of this book.", options: ["A. read", "B. are reading", "C. have read", "D. had read"], answer: "C" },
      { id: 8, q: "While I _______ my homework, the phone rang. (đang làm)", options: ["A. do", "B. was doing", "C. did", "D. have done"], answer: "B" },
      { id: 9, q: "The _______ are playing in the garden.", options: ["A. child", "B. childrens", "C. children", "D. childs"], answer: "C" },
      { id: 10, q: "Much _______ was provided about the new project.", options: ["A. information", "B. informations", "C. an information", "D. many information"], answer: "A" },
      { id: 11, q: "The police _______ looking for the thief.", options: ["A. is", "B. are", "C. was", "D. has"], answer: "B" },
      { id: 12, q: "I congratulated her _______ passing the exam.", options: ["A. for", "B. on", "C. about", "D. in"], answer: "B" },
      { id: 13, q: "Bad weather prevented us _______ going out.", options: ["A. from", "B. to", "C. at", "D. on"], answer: "A" },
      { id: 14, q: "He suggested _______ to the cinema tonight.", options: ["A. go", "B. going", "C. to go", "D. goes"], answer: "B" },
      { id: 15, q: "She apologized _______ me for being late.", options: ["A. with", "B. to", "C. for", "D. on"], answer: "B" },
      { id: 16, q: "It _______ me two hours to do my homework yesterday.", options: ["A. took", "B. spent", "C. takes", "D. lasted"], answer: "A" },
      { id: 17, q: "I spent three hours _______ my homework.", options: ["A. to do", "B. doing", "C. do", "D. done"], answer: "B" },
      { id: 18, q: "The teacher made the students _______ their homework.", options: ["A. to do", "B. do", "C. doing", "D. done"], answer: "B" },
      { id: 19, q: "She was made _______ all the housework.", options: ["A. do", "B. to do", "C. doing", "D. done"], answer: "B" },
      { id: 20, q: "My father used to _______ a lot when he was young.", options: ["A. smoke", "B. smoking", "C. smoked", "D. to smoke"], answer: "A" },
      { id: 21, q: "I am used to _______ up early in the morning.", options: ["A. get", "B. getting", "C. got", "D. to get"], answer: "B" },
      { id: 22, q: "This knife is used _______ the bread. (S là vật)", options: ["A. to cut", "B. cutting", "C. cut", "D. cuts"], answer: "A" },
      { id: 23, q: "They stopped _______ because the teacher came in. (ngừng hẳn)", options: ["A. to talk", "B. talking", "C. talk", "D. talked"], answer: "B" },
      { id: 24, q: "Don't forget _______ the door before leaving. (chưa làm)", options: ["A. to lock", "B. locking", "C. lock", "D. locked"], answer: "A" },
      { id: 25, q: "I remember _______ him somewhere before. (đã làm)", options: ["A. to see", "B. seeing", "C. see", "D. saw"], answer: "B" },
      { id: 26, q: "I would rather you _______ home now.", options: ["A. go", "B. went", "C. to go", "D. going"], answer: "B" },
      { id: 27, q: "This car needs _______. (ý bị động)", options: ["A. to repair", "B. repairing", "C. repair", "D. repaired"], answer: "B" },
      { id: 28, q: "It’s high time we _______ for the airport.", options: ["A. leave", "B. left", "C. to leave", "D. leaving"], answer: "B" },
      { id: 29, q: "I’ll have my brother _______ my bicycle. (nhờ vả chủ động)", options: ["A. fix", "B. to fix", "C. fixing", "D. fixed"], answer: "A" },
      { id: 30, q: "I got my hair _______ yesterday. (nhờ vả bị động)", options: ["A. cut", "B. to cut", "C. cutting", "D. cuts"], answer: "A" }
    ]
  },
  {
    part: 2,
    title: "PHẦN 2: CHIA DẠNG ĐÚNG CỦA ĐỘNG TỪ",
    instruction: "Gõ đáp án vào ô trống.",
    questions: [
      { id: 31, q: "How long (you/know) __________ her?", answer: "have you known" },
      { id: 32, q: "I (finish) __________ my homework; when I finish, I will go out.", answer: "have finished" },
      { id: 33, q: "Usually I walk to school, but today I (go) __________ by bus.", answer: "am going" },
      { id: 34, q: "At this time yesterday, we (watch) __________ TV.", answer: "were watching" },
      { id: 35, q: "He promised (help) __________ me with my project.", answer: "to help" },
      { id: 36, q: "My mother let me (stay) __________ up late on weekends.", answer: "stay" },
      { id: 37, q: "I don't need (buy) __________ a new car. (ý chủ động)", answer: "to buy" },
      { id: 38, q: "It's time for us (go) __________ home.", answer: "to go" },
      { id: 39, q: "They (just/arrive) __________ at the station.", answer: "have just arrived" },
      { id: 40, q: "While he (sleep) __________, the bell rang.", answer: "was sleeping" }
    ]
  },
  {
    part: 3,
    title: "PHẦN 3: VIẾT LẠI CÂU",
    instruction: "Hoàn thành phần còn thiếu của câu.",
    questions: [
      { id: 41, q: "This is the first time I have ever eaten this kind of food. => I have never...", answer: "eaten this kind of food before" },
      { id: 42, q: "It took her three hours to clean the house. => She spent...", answer: "three hours cleaning the house" },
      { id: 43, q: "\"Why don't we go to the beach?\" said the boy. => The boy suggested...", answer: "going to the beach" },
      { id: 44, q: "He often smoked when he was young. => He used...", answer: "to smoke when he was young" },
      { id: 45, q: "I would rather stay at home than go out. => I prefer...", answer: "staying at home to going out" },
      { id: 46, q: "The teacher made us stay after school. => We were...", answer: "made to stay after school" },
      { id: 47, q: "I asked someone to paint my house last week. => I had my house...", answer: "painted last week" },
      { id: 48, q: "To drive on the left is difficult for him. => He is not used...", answer: "to driving on the left" },
      { id: 49, q: "Stopping the noise is necessary now. => It’s time we...", answer: "stopped the noise" },
      { id: 50, q: "My father said I could use his car. => My father let...", answer: "me use his car" }
    ]
  }
];

const ARCHETYPES = [
  { id: 'warrior', name: 'Warrior', icon: <Shield className="w-8 h-8" /> },
  { id: 'leader', name: 'Leader', icon: <Crown className="w-8 h-8" /> },
  { id: 'sage', name: 'Sage', icon: <BookOpen className="w-8 h-8" /> },
  { id: 'creator', name: 'Creator', icon: <Palette className="w-8 h-8" /> },
  { id: 'explorer', name: 'Explorer', icon: <Compass className="w-8 h-8" /> },
  { id: 'lover', name: 'Lover', icon: <Heart className="w-8 h-8" /> },
  { id: 'caregiver', name: 'Caregiver', icon: <HandHelping className="w-8 h-8" /> },
  { id: 'jester', name: 'Jester', icon: <Laugh className="w-8 h-8" /> },
];

export default function App() {
  const [state, setState] = useState<'WELCOME' | 'QUIZ' | 'COMPLETION'>('WELCOME');
  const [name, setName] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState<any>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  // --- FULLSCREEN LOCK ---
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && state === 'QUIZ') {
        alert("Kỷ luật 1A: Bạn đã thoát Fullscreen. Bài làm bị hủy!");
        handleBackToHQ();
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [state]);

  const handleStart = async () => {
    if (!name.trim() || !selectedArchetype) {
      alert("Chiến binh cần danh tính và hệ nhân vật!");
      return;
    }
    try {
      if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      setState('QUIZ');
    } catch (err) { setState('QUIZ'); }
  };

  const handleBackToHQ = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setState('WELCOME');
    setUserAnswers({});
    setFinalScore(0);
  };

  const handleAnswerChange = (id: string, val: string) => {
    setUserAnswers(prev => ({ ...prev, [id]: val }));
  };

  const normalize = (s: string) => s.trim().toLowerCase().replace(/[.,!?;:]/g, "").replace(/\s+/g, " ");

  const calculateScore = () => {
    let score = 0;
    examData.forEach(part => {
      part.questions.forEach(q => {
        const u = userAnswers[q.id.toString()] || "";
        if (part.part === 1) {
          if (u.charAt(0).toUpperCase() === q.answer.toUpperCase()) score++;
        } else {
          if (normalize(u) === normalize(q.answer)) score++;
        }
      });
    });
    return score;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const score = calculateScore();
    setFinalScore(score);

    const message = `🎯 BÁO CÁO NHIỆM VỤ TỔNG HỢP (50 CÂU)\n👤 Học viên: ${name}\n🎭 Archetype: ${selectedArchetype.name}\n📊 ĐIỂM SỐ: ${score}/50\n📈 Tỷ lệ: ${((score / 50) * 100).toFixed(1)}%`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
      });
      setState('COMPLETION');
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    } catch (err) { console.error(err); setState('COMPLETION'); }
    finally { setIsSubmitting(false); }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-red-500/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        
        {state === 'WELCOME' && (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center min-h-screen p-6 max-w-4xl mx-auto">
            <div className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] shadow-2xl text-center backdrop-blur-md w-full">
              <Zap className="w-16 h-16 text-red-500 mx-auto mb-6 animate-pulse" />
              <h1 className="text-4xl font-black tracking-tighter mb-2 uppercase italic text-white leading-none">Honor Class <span className="text-red-500">1A</span></h1>
              <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs mb-10">BATTLEGROUND: MIXED GRAMMAR & VOCAB</p>

              <div className="max-w-md mx-auto space-y-8 text-left">
                <div>
                  <label className="text-[10px] font-black uppercase text-zinc-500 ml-1">Warrior ID</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nhập tên của em..." className="w-full bg-black border border-zinc-800 rounded-2xl px-6 py-4 mt-2 focus:border-red-600 outline-none transition-all font-bold text-red-400" />
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                  {ARCHETYPES.map(a => (
                    <button key={a.id} onClick={() => setSelectedArchetype(a)} className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-center ${selectedArchetype?.id === a.id ? 'border-red-600 bg-red-600/10 shadow-lg shadow-red-600/20' : 'border-zinc-800'}`}>
                      <div className={selectedArchetype?.id === a.id ? 'text-red-500' : 'text-zinc-500'}>{a.icon}</div>
                    </button>
                  ))}
                </div>

                <button onClick={handleStart} className="w-full bg-red-600 hover:bg-red-500 py-5 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-red-900/20">Initial Engagement</button>
              </div>
            </div>
          </motion.div>
        )}

        {state === 'QUIZ' && (
          <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto px-6 py-12">
            <div className="sticky top-4 z-50 bg-[#111111]/90 backdrop-blur-xl p-5 rounded-3xl border border-white/5 flex justify-between items-center mb-10 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white">{selectedArchetype.icon}</div>
                <div>
                  <h2 className="text-lg font-black uppercase leading-none">{name}</h2>
                  <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">In-Mission: 50 Questions</p>
                </div>
              </div>
              <div className="bg-black px-5 py-2 rounded-xl border border-zinc-800 flex items-center gap-2">
                <Zap size={14} className="text-red-500"/>
                <span className="font-mono text-red-500 font-black tracking-tighter">{Object.keys(userAnswers).length}/50</span>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="space-y-24 pb-40">
              {examData.map((section, sIdx) => (
                <section key={sIdx} className="space-y-10">
                  <div className="border-l-4 border-red-600 pl-6">
                    <h3 className="text-3xl font-black uppercase italic text-white leading-tight">{section.title}</h3>
                    <p className="text-zinc-500 text-sm mt-1 uppercase font-bold tracking-widest">{section.instruction}</p>
                  </div>

                  <div className="grid gap-6">
                    {section.questions.map((q) => (
                      <div key={q.id} className="bg-[#111111] p-8 rounded-3xl border border-white/5 group hover:border-red-500/30 transition-all shadow-xl">
                        <p className="text-lg font-bold text-zinc-200 leading-relaxed mb-6">
                          <span className="text-red-600 mr-2">Q{q.id}.</span> {q.q}
                        </p>
                        
                        {section.part === 1 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {q.options?.map(opt => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleAnswerChange(q.id.toString(), opt)}
                                className={`text-left p-4 rounded-xl text-xs transition-all border flex items-center gap-4 ${userAnswers[q.id.toString()] === opt ? 'bg-red-600 border-red-400 text-white shadow-lg' : 'bg-black/40 border-white/5 text-zinc-500 hover:border-red-500/50'}`}
                              >
                                <span className={`w-6 h-6 rounded flex items-center justify-center font-black ${userAnswers[q.id.toString()] === opt ? 'bg-white text-red-700' : 'bg-zinc-800 text-zinc-500'}`}>{opt.charAt(0)}</span>
                                <span className="font-medium tracking-wide">{opt.split('.')[1].trim()}</span>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <input
                            type="text"
                            autoComplete="off"
                            value={userAnswers[q.id.toString()] || ''}
                            onChange={(e) => handleAnswerChange(q.id.toString(), e.target.value)}
                            placeholder="Type your answer..."
                            className="w-full bg-black border border-zinc-800 rounded-xl px-6 py-4 text-red-500 focus:border-red-600 outline-none transition-all font-mono font-bold"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              <div className="fixed bottom-0 left-0 right-0 p-8 bg-zinc-950/90 backdrop-blur-2xl border-t border-zinc-900 flex justify-center z-50">
                <button type="submit" disabled={isSubmitting} className="w-full max-w-md bg-red-600 hover:bg-red-500 disabled:bg-zinc-800 text-white font-black text-xl py-6 rounded-2xl shadow-2xl shadow-red-900/40 transition-all active:scale-95 uppercase tracking-widest flex items-center justify-center gap-3">
                  {isSubmitting ? <Loader2 className="animate-spin w-6 h-6" /> : <><Send size={20}/> Transmit Intel</>}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {state === 'COMPLETION' && (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
             <Trophy size={80} className="text-yellow-500 mb-6 drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]" />
             <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter">Mission Accomplished</h2>
             <p className="text-zinc-500 mb-10 max-w-md mx-auto text-lg italic tracking-tight italic">Chiến báo đã được mã hóa và gửi về HQ.</p>
             
             <div className="bg-[#111111] border-4 border-red-500/30 rounded-[2.5rem] p-10 mb-12 w-full max-w-xl shadow-2xl">
                <div className="text-9xl font-black text-red-500 mb-2">{finalScore}<span className="text-zinc-700 text-4xl">/50</span></div>
                <div className="text-xs text-zinc-500 uppercase font-black tracking-[0.3em] border-t border-white/5 pt-6">Accuracy Intel Rating</div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl text-left overflow-y-auto max-h-[30vh] custom-scrollbar pr-4 mb-8">
                {examData.flatMap(p => p.questions).map(q => {
                  let isCorrect = false;
                  const u = userAnswers[q.id.toString()] || "";
                  if (q.options) {
                    isCorrect = u.charAt(0).toUpperCase() === q.answer.toUpperCase();
                  } else {
                    isCorrect = normalize(u) === normalize(q.answer);
                  }
                  
                  return (
                    <div key={q.id} className="bg-black/40 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-zinc-600 uppercase">Question {q.id}</span>
                        <span className="text-zinc-400 text-xs line-clamp-1">{q.q}</span>
                      </div>
                      <div className="text-right">
                        <span className={`font-black text-xs ${isCorrect ? 'text-emerald-500' : 'text-red-500'}`}>
                          {u || 'EMPTY'} {isCorrect ? '✅' : `❌`}
                        </span>
                        {!isCorrect && <p className="text-[8px] text-zinc-600 font-bold uppercase mt-1">Ans: {q.answer}</p>}
                      </div>
                    </div>
                  )
                })}
             </div>

             <button onClick={handleBackToHQ} className="text-zinc-500 hover:text-white font-bold uppercase tracking-widest underline underline-offset-8 transition-all hover:scale-110">Return to Headquarters</button>
          </motion.div>
        )}

      </AnimatePresence>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #333; }
      `}</style>
    </div>
  );
}
