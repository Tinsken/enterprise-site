
"use client";
import { useState } from "react";

export default function Page() {
  const [tab, setTab] = useState("overview");
  const bullets = [
    "Интерактивни часови и сценска подготовка",
    "Мали групи и buddy-system",
    "Две завршни продукции годишно",
    "Сертификат по модул",
  ];
  const classDetails = [
    "Возрастни групи: 3–6, 7–8, 9–12, 13–18",
    "Траење: 60 или 90 мин. по сесија",
    "Фреквенција: 1–2 пати неделно",
    "Настава: студио + сцена (real stage)",
    "Материјали обезбедени",
  ];
  const pricing = [
    { plan: "Базичен", features: ["1x неделно", "Група", "Еден фокус-инструмент"] },
    { plan: "Стандард", features: ["2x неделно", "Група + Бенд", "Концерт/перформанс"] },
    { plan: "Про", features: ["2x неделно", "Индивидуално + Бенд", "Студио + сертификат"] },
  ];

  return (
    <div className="font-sans text-slate-900">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b">
        <div className="container py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-bold">E</div>
            <div>
              <div className="text-lg font-bold leading-tight">Music School Enterprise</div>
              <div className="text-xs text-slate-500">Прво рок музичко училиште во Македонија</div>
            </div>
          </div>
          <a href="#enroll" className="btn btn-primary">Бесплатен пробен час</a>
        </div>
      </header>

      <section className="bg-slate-50">
        <div className="container py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="badge mb-3">Enterprise • Основано 2002</span>
            <h1 className="text-4xl font-extrabold leading-tight">Детска музичка програма – структура со табови</h1>
            <p className="mt-3 text-slate-700 text-lg">
              MVP што ја реплицира организацијата на референтната страница: Overview, Curriculum, Schedule,
              Class Details, FAQs, Pricing, Gallery, Enroll.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {bullets.map(b => (
                <div key={b} className="text-sm text-slate-700 flex gap-2 items-start">
                  <span>•</span><span>{b}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a href="#enroll" className="btn btn-primary">Закажи пробен час</a>
              <a href="#contact" className="btn btn-outline">Контакт</a>
            </div>
          </div>
          <div className="aspect-video rounded-2xl overflow-hidden shadow bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed?listType=playlist&list=UUyFofY8pT9QuOozycEw2ZAg"
              title="Enterprise YouTube"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="py-12" id="tabs">
        <div className="container">
          <div className="flex flex-wrap gap-2">
            {["overview","curriculum","schedule","details","faqs","pricing","gallery","enroll"].map(v => (
              <button key={v} onClick={()=>setTab(v)} className={`tab-btn ${tab===v?"active":""}`}>
                {v[0].toUpperCase()+v.slice(1)}
              </button>
            ))}
          </div>

          {/* OVERVIEW */}
          {tab==="overview" && (
            <div className="mt-6 grid lg:grid-cols-2 gap-6 items-start">
              <div className="grid gap-4">
                <div className="card p-4"><h3 className="font-semibold mb-2">Што добива детето?</h3>
                  <ul className="text-sm text-slate-700 grid gap-2 list-disc pl-5">
                    <li>Запознавање со сите инструменти</li>
                    <li>Развој на ритам, слуш и координација</li>
                    <li>Социјализација и тимска работа</li>
                    <li>Настап на сцена со бенд</li>
                  </ul>
                </div>
                <div className="card p-4"><h3 className="font-semibold mb-2">За кого е?</h3>
                  <p className="text-sm text-slate-700">Почетници и млади музичари со интерес за поп/рок репертоар.</p>
                </div>
              </div>
              <div className="aspect-video rounded-2xl overflow-hidden shadow bg-slate-200" />
            </div>
          )}

          {/* CURRICULUM */}
          {tab==="curriculum" && (
            <div className="mt-6 grid-cards">
              {["Ритам & перкусии","Клавијатури & пијано","Гитара & бас","Вокал","Бенд секција","Студио/снимање"].map(t => (
                <div key={t} className="card p-4">
                  <h3 className="font-semibold">{t}</h3>
                  <p className="text-sm text-slate-600 mt-2">Краток опис на модулот и целите (ќе вметнеме финален текст).</p>
                </div>
              ))}
            </div>
          )}

          {/* SCHEDULE */}
          {tab==="schedule" && (
            <div className="mt-6 card p-4">
              <h3 className="font-semibold mb-2">Термини</h3>
              <div className="text-sm text-slate-700 grid gap-2">
                <div>Пон/Сре/Пет – 17:00 • 18:30</div>
                <div>Втор/Чет – 18:00 • 19:30</div>
                <div className="text-xs text-slate-500">* Финалните термини по интерес/возраст.</div>
              </div>
            </div>
          )}

          {/* DETAILS */}
          {tab==="details" && (
            <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              {classDetails.map(d => <div key={d} className="card p-4 text-sm text-slate-700">{d}</div>)}
            </div>
          )}

          {/* FAQS */}
          {tab==="faqs" && (
            <div className="mt-6 grid gap-3">
              {[
                ["Дали е потребно претходно искуство?","Не. Дизајнирано за целосни почетници."],
                ["Дали обезбедувате инструменти?","Да, во студио. За дома даваме препораки според буџет."],
                ["Колку ученици има во група?","Типично 6–10, зависно од модул и возраст."]
              ].map(([q,a])=> (
                <details key={q} className="card p-4">
                  <summary className="cursor-pointer font-semibold">{q}</summary>
                  <p className="text-sm text-slate-700 mt-2">{a}</p>
                </details>
              ))}
            </div>
          )}

          {/* PRICING */}
          {tab==="pricing" && (
            <div className="mt-6 grid md:grid-cols-3 gap-6">
              {pricing.map(p => (
                <div key={p.plan} className="card p-4">
                  <h3 className="font-semibold">{p.plan}</h3>
                  <ul className="text-sm text-slate-700 grid gap-2 mt-2 list-disc pl-5">
                    {p.features.map(f => <li key={f}>{f}</li>)}
                  </ul>
                  <a href="#enroll" className="btn btn-primary mt-4">Аплицирај</a>
                </div>
              ))}
            </div>
          )}

          {/* GALLERY */}
          {tab==="gallery" && (
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1,2,3,4,5,6].map(i => <div key={i} className="aspect-video rounded-2xl bg-slate-200 shadow-inner" />)}
            </div>
          )}

          {/* ENROLL */}
          {tab==="enroll" && (
            <div className="mt-6 card p-4" id="enroll">
              <h3 className="font-semibold mb-2">Пријава за пробен час</h3>
              <form onSubmit={(e)=>{
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                const email = (form.elements.namedItem("email") as HTMLInputElement).value;
                const phone = (form.elements.namedItem("phone") as HTMLInputElement).value;
                const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
                const body = encodeURIComponent(`Име: ${name}\\nEmail: ${email}\\нТелефон: ${phone}\\nПорака: ${message}`);
                window.location.href = `mailto:enterprise@placeholder.mk?subject=Запис%20интерес&body=${body}`;
              }} className="grid gap-3 max-w-lg">
                <input required name="name" placeholder="Име и презиме" className="rounded-2xl border px-3 py-2" />
                <input required name="email" type="email" placeholder="Email" className="rounded-2xl border px-3 py-2" />
                <input name="phone" placeholder="Телефон" className="rounded-2xl border px-3 py-2" />
                <textarea name="message" rows={5} placeholder="Порака / возраст / интерес" className="rounded-2xl border px-3 py-2" />
                <div className="flex items-center gap-3">
                  <button className="btn btn-primary" type="submit">Испрати</button>
                  <a href="#contact" className="underline text-sm">Алтернативен контакт</a>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      <section id="contact" className="py-12 bg-slate-50 border-t">
        <div className="container grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-bold">Enterprise контакти</h2>
            <div className="mt-4 grid gap-2 text-slate-700 text-sm">
              <div>Телефон: +389 70 230 886</div>
              <div>Email: enterprise@placeholder.mk</div>
              <div>Instagram: musicschoolenterprise</div>
              <div>Facebook: Music.School.Enterprise</div>
              <div>YouTube: Enterprise</div>
            </div>
          </div>
          <div className="card p-4 text-sm text-slate-600 grid gap-2">
            <div>• 23 години континуитет</div>
            <div>• Единствен Steinberg сертифициран центар</div>
            <div>• Реален stage & студиски тренинг</div>
            <div>• Две продукции годишно</div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="container py-8 text-xs text-slate-500 text-center">
          © {new Date().getFullYear()} Enterprise • Скопје • www.enterprise.com.mk
        </div>
      </footer>
    </div>
  );
}
