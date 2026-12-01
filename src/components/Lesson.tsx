import type { ReactNode } from "react";
import {
  ArrowRight,
  Baby,
  BookUser,
  Briefcase,
  Globe2,
  Guitar,
  Home,
  MapPin,
  MessageCircle,
  Pizza,
  Sparkles,
  TriangleAlert,
  User,
  Utensils,
} from "lucide-react";
import { numberParts, numberToGerman, PERSONS, VERBS } from "@/lib/german";
import type { SkillId } from "@/lib/skills";
import { Marked, SpeakBtn } from "./ui";

function Sec({ icon, title, children, color }: { icon: ReactNode; title: string; children: ReactNode; color?: string }) {
  return (
    <section className="card rise p-5">
      <h2 className="mb-4 flex items-center gap-3 text-lg font-black">
        <span
          className="grid h-9 w-9 place-items-center rounded-xl border-2"
          style={{ background: color ?? "var(--accent)", borderColor: "var(--line)", color: "#fff" }}
        >
          {icon}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Line({ de, pl }: { de: string; pl?: string }) {
  return (
    <div className="flex items-center gap-3 py-1.5">
      <SpeakBtn text={de.replace(/\[\[|\]\]/g, "")} />
      <div className="min-w-0">
        <div className="text-lg font-black leading-tight">
          <Marked text={de} />
        </div>
        {pl && <div className="muted text-sm font-semibold">{pl}</div>}
      </div>
    </div>
  );
}

function Tip({ children }: { children: ReactNode }) {
  return (
    <div
      className="flex items-start gap-3 rounded-2xl border-2 border-dashed p-3 font-bold"
      style={{ borderColor: "var(--line)", background: "var(--card2)" }}
    >
      <Sparkles size={20} className="mt-0.5 shrink-0" style={{ color: "var(--c4)" }} />
      <div>{children}</div>
    </div>
  );
}

/* ───────────── 1 ───────────── */
function Pytania() {
  const rows: [string, string, string][] = [
    ["Wo?", "gdzie", "in Berlin"],
    ["Wie?", "jak", "Robert"],
    ["Was?", "co", "Sport"],
    ["Woher?", "skąd", "aus Polen"],
    ["Wer?", "kto", "Max"],
    ["Wie alt?", "ile lat", "15 Jahre"],
  ];
  return (
    <>
      <Sec icon={<MessageCircle size={20} />} title="Wzór" color="var(--c1)">
        <div className="flex flex-wrap items-center gap-2 text-lg font-black">
          <span className="nk nk-h">W-Wort</span>+<span className="nk nk-u">czasownik</span>+<span className="nk nk-t">podmiot</span>
          <ArrowRight size={18} /> <span>Wo wohnt er?</span>
        </div>
      </Sec>
      <Sec icon={<ArrowRight size={20} />} title="Zdanie → pytanie" color="var(--c1)">
        {[
          ["Er wohnt [[in Chrzanów]].", "Wo wohnt er?"],
          ["Ich heiße [[Robert]].", "Wie heißt du?"],
          ["Kaya mag [[Sport]].", "Was mag Kaya?"],
        ].map(([a, b]) => (
          <div key={a} className="flex flex-wrap items-center gap-x-3 border-b border-dashed py-2 last:border-0" style={{ borderColor: "var(--grid)" }}>
            <span className="text-lg font-bold">
              <Marked text={a} />
            </span>
            <ArrowRight size={18} style={{ color: "var(--good)" }} />
            <span className="text-lg font-black" style={{ color: "var(--good)" }}>
              {b}
            </span>
            <SpeakBtn text={b} />
          </div>
        ))}
      </Sec>
      <Sec icon={<Sparkles size={20} />} title="Pytajniki" color="var(--c1)">
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th>Wort</th>
                <th>PL</th>
                <th>Odpowiedź</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([w, p, a]) => (
                <tr key={w}>
                  <td className="font-black" style={{ color: "var(--c1)" }}>{w}</td>
                  <td>{p}</td>
                  <td className="muted">{a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>
      <Sec icon={<User size={20} />} title="Mini-dialog" color="var(--c1)">
        <Line de="Wie heißt du?" pl="Ich heiße Lena." />
        <Line de="Wo wohnst du?" pl="Ich wohne in Berlin." />
        <Line de="Woher kommst du?" pl="Ich komme aus Polen." />
        <Line de="Wie alt bist du?" pl="Ich bin 15 Jahre alt." />
        <Line de="Was magst du?" pl="Ich mag Pizza." />
      </Sec>
    </>
  );
}

/* ───────────── 2 ───────────── */
function Polacz() {
  const rows: [ReactNode, string, string, string][] = [
    [<User key="a" size={20} />, "Name", "imię", "Ida, Robert"],
    [<Briefcase key="b" size={20} />, "Beruf", "zawód", "Lehrerin, Schüler"],
    [<Baby key="c" size={20} />, "Alter", "wiek", "17, 13"],
    [<Guitar key="d" size={20} />, "Hobby", "hobby", "Musik, Sport"],
    [<Pizza key="e" size={20} />, "Lieblingsessen", "ulubione jedzenie", "Pizza, Pasta"],
    [<MapPin key="f" size={20} />, "Wohnort", "miejsce zamieszkania", "Berlin, Chrzanów"],
    [<Globe2 key="g" size={20} />, "Land", "kraj", "Polen, Deutschland"],
  ];
  return (
    <>
      <Sec icon={<BookUser size={20} />} title="Kategorie" color="var(--c2)">
        <div className="overflow-x-auto">
          <table className="tbl">
            <tbody>
              {rows.map(([ic, de, pl, ex]) => (
                <tr key={de}>
                  <td style={{ color: "var(--c2)" }}>{ic}</td>
                  <td className="font-black">{de}</td>
                  <td>{pl}</td>
                  <td className="muted">{ex}</td>
                  <td>
                    <SpeakBtn text={de} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>
      <Sec icon={<Utensils size={20} />} title="Jak to zapamiętać?" color="var(--c2)">
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            ["Ida", "Name"],
            ["Pizza", "Lieblingsessen"],
            ["Musik", "Hobby"],
            ["Lehrerin", "Beruf"],
            ["17", "Alter"],
          ].map(([a, b]) => (
            <div key={a} className="card-flat flex items-center justify-between px-4 py-2 font-black">
              <span>{a}</span>
              <ArrowRight size={16} className="muted" />
              <span style={{ color: "var(--c2)" }}>{b}</span>
            </div>
          ))}
        </div>
      </Sec>
    </>
  );
}

/* ───────────── 3 ───────────── */
function Zdania() {
  const lines: [string, string][] = [
    ["Das ist Katrin.", "To jest Katrin."],
    ["Sie ist 15 Jahre alt.", "Ona ma 15 lat."],
    ["Sie kommt aus Deutschland und sie wohnt in Berlin.", "Pochodzi z Niemiec i mieszka w Berlinie."],
    ["Sie ist Schülerin.", "Jest uczennicą."],
    ["Sie spielt Gitarre.", "Gra na gitarze."],
  ];
  const data = [
    [<User key="1" size={15} />, "Katrin"],
    [<Baby key="2" size={15} />, "15"],
    [<MapPin key="3" size={15} />, "Berlin"],
    [<Globe2 key="4" size={15} />, "Deutschland"],
    [<Guitar key="5" size={15} />, "Gitarre spielen"],
    [<Briefcase key="6" size={15} />, "Schülerin"],
  ];
  return (
    <>
      <Sec icon={<Sparkles size={20} />} title="Dane → tekst" color="var(--c3)">
        <div className="mb-4 flex flex-wrap gap-2">
          {data.map(([ic, t], i) => (
            <span key={i} className="chip" style={{ color: "var(--c3)" }}>
              {ic} <span style={{ color: "var(--ink)" }}>{t}</span>
            </span>
          ))}
        </div>
        {lines.map(([de, pl]) => (
          <Line key={de} de={de} pl={pl} />
        ))}
      </Sec>
      <Sec icon={<BookUser size={20} />} title="Klocki" color="var(--c3)">
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th></th>
                <th>Wzór</th>
                <th>Przykład</th>
              </tr>
            </thead>
            <tbody>
              {[
                [<User key="a" size={18} />, "Das ist + imię", "Das ist Katrin."],
                [<Baby key="b" size={18} />, "Er/Sie ist + liczba + Jahre alt", "Sie ist 15 Jahre alt."],
                [<Globe2 key="c" size={18} />, "Er/Sie kommt aus + kraj", "Sie kommt aus Deutschland."],
                [<Home key="d" size={18} />, "Er/Sie wohnt in + miasto", "Sie wohnt in Berlin."],
                [<Briefcase key="e" size={18} />, "Er/Sie ist + zawód", "Sie ist Schülerin."],
                [<Guitar key="f" size={18} />, "Er/Sie spielt + hobby", "Sie spielt Gitarre."],
              ].map(([ic, a, b], i) => (
                <tr key={i}>
                  <td style={{ color: "var(--c3)" }}>{ic}</td>
                  <td className="font-black">{a}</td>
                  <td className="muted">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>
      <Tip>Czasownik zawsze na 2. miejscu. Ona = <b>sie</b>, on = <b>er</b>. Uczennica = Schülerin, uczeń = Schüler.</Tip>
    </>
  );
}

/* ───────────── 4 ───────────── */
function Liczby() {
  const small = Array.from({ length: 20 }, (_, i) => i);
  const tens = [20, 30, 40, 50, 60, 70, 80, 90];
  const ex = [172, 876, 412, 593];
  return (
    <>
      <Sec icon={<Sparkles size={20} />} title="Wzór: jedności + und + dziesiątki" color="var(--c4)">
        <div className="grid gap-4">
          {ex.map((n) => (
            <div key={n} className="flex flex-wrap items-center gap-2">
              <span className="hand w-14 text-2xl font-black">{n}</span>
              <ArrowRight size={16} className="muted" />
              {numberParts(n).map((p, i) => (
                <span key={i} className={`nk nk-${p.kind}`}>
                  {p.text}
                </span>
              ))}
              <SpeakBtn text={numberToGerman(n)} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
          <span className="nk nk-u">jedności</span>
          <span className="nk nk-h">hundert</span>
          <span className="nk nk-and">und</span>
          <span className="nk nk-t">dziesiątki</span>
          <span className="nk nk-x">10–19</span>
        </div>
      </Sec>

      <Sec icon={<BookUser size={20} />} title="0 – 19" color="var(--c4)">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {small.map((n) => (
            <div key={n} className="card-flat flex items-center gap-2 px-3 py-2">
              <span className="hand w-7 text-lg font-black" style={{ color: "var(--c4)" }}>
                {n}
              </span>
              <span className="font-bold">{numberToGerman(n)}</span>
            </div>
          ))}
        </div>
      </Sec>

      <Sec icon={<BookUser size={20} />} title="Dziesiątki i setki" color="var(--c4)">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tens.map((n) => (
            <div key={n} className="card-flat flex items-center gap-2 px-3 py-2">
              <span className="hand w-7 text-lg font-black" style={{ color: "var(--c3)" }}>
                {n}
              </span>
              <span className="font-bold">{numberToGerman(n)}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {[100, 200, 300, 500, 700, 900].map((n) => (
            <div key={n} className="card-flat flex items-center gap-2 px-3 py-2">
              <span className="hand w-10 text-lg font-black" style={{ color: "var(--c1)" }}>
                {n}
              </span>
              <span className="font-bold">{numberToGerman(n)}</span>
            </div>
          ))}
        </div>
      </Sec>

      <Sec icon={<TriangleAlert size={20} />} title="Pułapki" color="var(--bad)">
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            ["16", "sechzehn", "bez „s” (nie sechszehn)"],
            ["17", "siebzehn", "bez „en”"],
            ["30", "dreißig", "ß, nie „zig”"],
            ["60 / 70", "sechzig / siebzig", "krótsze"],
            ["21", "einundzwanzig", "ein, nie eins"],
            ["101", "einhunderteins", "na końcu eins"],
          ].map(([a, b, c]) => (
            <div key={a} className="card-flat px-3 py-2">
              <span className="hand mr-2 text-lg font-black" style={{ color: "var(--bad)" }}>{a}</span>
              <span className="font-black">{b}</span>
              <div className="muted text-xs font-bold">{c}</div>
            </div>
          ))}
        </div>
      </Sec>
      <Tip>Pisz jednym słowem. Kolejność jest odwrotna niż po polsku: 72 = zwei·und·siebzig („dwa i siedemdziesiąt”).</Tip>
    </>
  );
}

/* ───────────── 5 ───────────── */
function Czasowniki() {
  const endings = ["-e", "-st", "-t", "-en", "-t", "-en"];
  return (
    <>
      <Sec icon={<Sparkles size={20} />} title="Końcówki" color="var(--c5)">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PERSONS.map((p, i) => (
            <div key={p} className="card-flat flex items-center justify-between px-3 py-2">
              <span className="font-black">{p}</span>
              <span className="nk nk-t">{endings[i]}</span>
            </div>
          ))}
        </div>
      </Sec>

      <Sec icon={<BookUser size={20} />} title="Odmiana" color="var(--c5)">
        <div className="overflow-x-auto">
          <table className="tbl">
            <thead>
              <tr>
                <th>czasownik</th>
                {PERSONS.map((p) => (
                  <th key={p}>{p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {VERBS.map((v) => {
                const stem = v.inf.endsWith("en") ? v.inf.slice(0, -2) : v.inf;
                return (
                  <tr key={v.inf}>
                    <td>
                      <div className="font-black">{v.inf}</div>
                      <div className="muted text-xs font-bold">{v.pl}</div>
                    </td>
                    {v.forms.map((f, i) =>
                      f.startsWith(stem) && stem !== v.inf ? (
                        <td key={i} className="reg">
                          {stem}
                          <span className="end">{f.slice(stem.length)}</span>
                        </td>
                      ) : (
                        <td key={i} className="irr">
                          {f}
                        </td>
                      ),
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
          <span><span className="end">-e</span> końcówka</span>
          <span><span className="irr">rot</span> nieregularne – ucz się na pamięć</span>
        </div>
      </Sec>

      <Sec icon={<MessageCircle size={20} />} title="W zdaniu" color="var(--c5)">
        <Line de="Ich wohne in Chrzanów." pl="wohnen – mieszkać" />
        <Line de="Er kommt aus Polen." pl="kommen – pochodzić" />
        <Line de="Was machst du?" pl="machen – robić" />
        <Line de="Sie fährt nach Berlin." pl="fahren – jeździć" />
        <Line de="Ich bin 14 Jahre alt." pl="sein – być" />
        <Line de="Wir haben einen Hund." pl="haben – mieć" />
      </Sec>
      <Tip>fahren: <b>a → ä</b> tylko w du i er/sie/es. sein i haben to wyjątki – tylko pamięć.</Tip>
    </>
  );
}

/* ───────────── 6 ───────────── */
function Opis() {
  const ex = "Ich heiße Robert. Ich bin 14 Jahre alt. Ich komme aus Polen und ich wohne in Chrzanów. Ich bin Schüler. Ich mag Sport.";
  const steps: [ReactNode, string][] = [
    [<User key="1" size={20} />, "Ich heiße …"],
    [<Baby key="2" size={20} />, "Ich bin … Jahre alt."],
    [<Globe2 key="3" size={20} />, "Ich komme aus … und ich wohne in …"],
    [<Briefcase key="4" size={20} />, "Ich bin Schüler / Schülerin."],
    [<Guitar key="5" size={20} />, "Ich mag … / Ich spiele …"],
  ];
  return (
    <>
      <Sec icon={<BookUser size={20} />} title="5 klocków" color="var(--c6)">
        <ol className="grid gap-2">
          {steps.map(([ic, t], i) => (
            <li key={i} className="card-flat flex items-center gap-3 px-3 py-2.5">
              <span className="hand w-6 text-xl font-black" style={{ color: "var(--c6)" }}>{i + 1}</span>
              <span style={{ color: "var(--c6)" }}>{ic}</span>
              <span className="font-black">{t}</span>
            </li>
          ))}
        </ol>
      </Sec>
      <Sec icon={<Sparkles size={20} />} title="Wzór" color="var(--c6)">
        <div className="flex items-start gap-3">
          <p className="flex-1 text-lg font-bold leading-relaxed">{ex}</p>
          <SpeakBtn text={ex} small={false} />
        </div>
      </Sec>
      <Tip>4–5 zdań wystarczy. Zdanie = wielka litera + kropka. Wpisz swoje dane – a trener sprawdzi, czego brakuje.</Tip>
      <Sec icon={<MessageCircle size={20} />} title="Hobby – gotowce" color="var(--c6)">
        <div className="flex flex-wrap gap-2">
          {["Ich spiele Gitarre.", "Ich spiele Fußball.", "Ich höre Musik.", "Ich mag Sport.", "Ich mag Pizza.", "Ich schwimme gern."].map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </Sec>
    </>
  );
}

export default function Lesson({ skill }: { skill: SkillId }) {
  return (
    <div className="grid gap-5">
      {skill === "pytania" && <Pytania />}
      {skill === "polacz" && <Polacz />}
      {skill === "zdania" && <Zdania />}
      {skill === "liczby" && <Liczby />}
      {skill === "czasowniki" && <Czasowniki />}
      {skill === "opis" && <Opis />}
    </div>
  );
}
