/* ═══ PROJECT DATA — single source for index.html (sheets + builds) and project.html ═══
   group: "sheet"  → Frame 02 drawing sheets (A-0x)
          "build"  → Frame 03 mosaic (B-0x)
   Moving a project between the two is a one-word change. */
window.PROJECTS = {
  "brain-tumor": {
    group: "sheet", code: "A-01", short: "Brain tumor",
    name: "Hybrid Quantum-Classical Brain Tumor Classifier",
    title: "Brain Tumor Classifier",
    one: "DenseNet121 plus a 4-qubit quantum circuit, reading brain MRI scans with heatmaps a clinician can check.",
    tagline: "A DenseNet121 + 4-qubit PennyLane variational circuit that classifies brain MRI scans with interpretable, research-grade diagnostics — and a +6% lift over the classical baseline.",
    type: "Healthcare · Quantum ML", role: "ML Engineer & Full-stack", built: "May 2026", year: "2026",
    status: "Live", platform: "Web app · Vercel + Render", team: "Solo",
    visit: "https://hybrid-quantum-classical-brain-tumo.vercel.app/",
    source: "https://github.com/anubhav9369/Brain-Tumor-classification-and-severity-detector",
    cover: "assets/img/work/brain-tumor-cover.webp", shot: "assets/img/work/brain-tumor-live.webp",
    outcome: { v: "88.3%", cap: "test accuracy, +6% over baseline" },
    note: "88.3% · +6% over classical",
    metrics: [ {v:"88.3%",cap:"test accuracy on held-out MRI scans"}, {v:"+6%",cap:"over the classical DenseNet121 baseline"}, {v:"6,000",cap:"MRI scans across 4 classes"} ],
    tech: ["PennyLane","DenseNet121","FastAPI","React","Vite","Grad-CAM"],
    sections: [
      { title:"Why I built this", body:[
        "Medical imaging models often work as black boxes — accurate, but impossible for a clinician to trust or interrogate. I wanted to explore whether a <em>hybrid quantum-classical</em> architecture could push accuracy while keeping the output interpretable.",
        "The goal was research-grade inference that a non-technical user could actually read — heatmaps, reports, and clear class predictions." ], img:"assets/img/work/brain-tumor-1.webp" },
      { title:"How it works", body:[
        "Classical <em>DenseNet121</em> handles feature extraction; a <em>4-qubit variational PennyLane circuit</em> sits on top for classification. Trained on 6,000 MRI scans (BRISC 2025) across Glioma, Meningioma, Pituitary, and No-Tumor classes.",
        "The full stack ships as a diagnostic web app — <em>React/Vite on Vercel, FastAPI on Render</em> — with Grad-CAM heatmaps, 4-qubit circuit diagrams, and auto-generated clinical reports." ], file:"hybrid_model.py", code:`import pennylane as qml
import torch.nn as nn

dev = qml.device("default.qubit", wires=4)

@qml.qnode(dev, interface="torch")
def circuit(inputs, weights):
    qml.AngleEmbedding(inputs, wires=range(4))
    qml.BasicEntanglerLayers(weights, wires=range(4))
    return [qml.expval(qml.PauliZ(i)) for i in range(4)]

class HybridNet(nn.Module):                # DenseNet121 + quantum
    def __init__(self):
        self.backbone = densenet121(pretrained=True)
        self.q = qml.qnn.TorchLayer(circuit, w_shapes)
        self.fc = nn.Linear(4, 4)          # 4 tumor classes
# 88.3% test accuracy  (+6% over classical baseline)` },
      { title:"Results", body:[
        "<em>88.3% test accuracy</em> — a +6% improvement over the classical DenseNet121 baseline — with interpretable outputs at every step." ] }
    ]
  },
  "misinformation": {
    group: "sheet", code: "A-02", short: "Misinformation",
    name: "Real-Time Misinformation Detection Platform",
    title: "Misinformation Detector",
    one: "A fine-tuned BERT inside a browser extension that flags misleading news while you read it.",
    tagline: "Fine-tuned BERT that flags misleading news at the moment you read it — delivered as a browser extension with sub-second inference and zero user friction.",
    type: "NLP · Deep Learning", role: "ML Engineer & Full-stack", built: "Sep 2025", year: "2025",
    status: "Open source", platform: "Browser extension + Flask API", team: "Solo",
    visit: "", source: "https://github.com/anubhav9369/FakeNewsDetector_Extension",
    cover: "assets/img/work/misinformation-cover.webp", shot: "assets/img/work/misinformation-1.webp", shotFit: "contain",
    outcome: { v: "96%", cap: "accuracy across diverse sources" },
    note: "96% · presented at ICNCS 2025",
    metrics: [ {v:"96%",cap:"classification accuracy across politically diverse sources"}, {v:"50k+",cap:"news articles used for fine-tuning"}, {v:"< 1 s",cap:"to classify an article in the browser"} ],
    tech: ["BERT","Flask","JavaScript","Deep Learning","Python","REST API"],
    sections: [
      { title:"Why I built this", body:[
        "Misinformation spreads faster than any fact-check can follow. By the time an article is debunked, it has already been read and shared thousands of times.",
        "I wanted detection to happen <em>at the point of reading</em> — not on a separate fact-checking site you have to visit, but right inside the browser, with zero friction." ], imgs:["assets/img/work/misinformation-1.webp","assets/img/work/misinformation-2.webp"] },
      { title:"How it works", body:[
        "I fine-tuned <em>BERT</em> on 50,000+ multi-source news articles spanning politically diverse datasets, optimising for generalisation beyond the training distribution.",
        "The model is served through a <em>Python/Flask REST API</em>, consumed by a lightweight JavaScript browser extension. As you read, content is classified in under a second and flagged inline." ], file:"detect.py", code:`# fine-tune BERT for misinformation detection
from transformers import BertForSequenceClassification, Trainer

model = BertForSequenceClassification.from_pretrained(
    "bert-base-uncased", num_labels=2)

trainer = Trainer(model=model, args=args,
                  train_dataset=news_ds)   # 50k+ articles
trainer.train()                            # -> 96% accuracy

# served via Flask, called by the browser extension
@app.post("/predict")
def predict():
    prob = classify(request.json["text"])
    return {"label": "fake" if prob > 0.5 else "real",
            "confidence": round(prob, 3)}` },
      { title:"Results", body:[
        "The system reached <em>96% classification accuracy</em> across politically diverse sources, with robust generalisation to unseen distributions.",
        "Most importantly, it disappears into the workflow — no copy-pasting, no extra tabs, just a quiet signal where you already read.",
        "Presented at <em>ICNCS 2025</em>, VIT Chennai." ] }
    ]
  },
  "papermind": {
    group: "sheet", code: "A-03", short: "PaperMind",
    name: "PaperMind — LLM Research Q&A with RAG",
    title: "PaperMind",
    one: "Ask a research paper anything. Answers are grounded in its own text, with the retrieved chunks shown.",
    tagline: "A retrieval-augmented generation pipeline that answers questions grounded in your research papers, with chunk-score transparency to prove the retrieval is real.",
    type: "GenAI · RAG", role: "ML Engineer", built: "Mar 2026", year: "2026",
    status: "Live", platform: "Web app · Vercel", team: "Solo",
    visit: "https://papermind-vercel-anubhav9369s-projects.vercel.app/", source: "https://github.com/anubhav9369",
    cover: "assets/img/work/papermind-cover.webp", shot: "assets/img/work/papermind-live.webp",
    outcome: { v: "top-5", cap: "grounded chunks, scores shown" },
    note: "grounded answers, scores on screen",
    metrics: [ {v:"384-d",cap:"Gemini embeddings per chunk"}, {v:"top-5",cap:"retrieved chunks ground every answer"}, {v:"500 / 100",cap:"words per chunk / overlap"} ],
    tech: ["Gemini 3.5 Flash-Lite","Gemini Embeddings","Next.js","Vercel","Pinecone","PyMuPDF"],
    sections: [
      { title:"Why I built this", body:[
        "LLMs are confident even when they're wrong. For research, that's dangerous — you need answers that are <em>grounded in the source</em>, with a way to verify them.",
        "PaperMind was my attempt at a research assistant you can actually trust." ], img:"assets/img/work/papermind-1.webp" },
      { title:"How it works", body:[
        "The pipeline runs semantic chunking → 384-dim <em>Gemini</em> embeddings → <em>Pinecone</em> vector search → top-5 grounded context → <em>Gemini 3.5 Flash-Lite</em> answers.",
        "A live <em>Vercel</em> app exposes chunk-score transparency, so you can see exactly which passages grounded each answer — confirming retrieval quality in production. Upload a paper, get a structured summary, then ask questions, browse its figures, or run semantic search." ], file:"rag_pipeline.py", code:`chunks = chunk_text(pdf_text)              # 500 words, 100 overlap
vecs = gemini_embed(chunks)                # gemini-embedding-001, 384-dim
index.upsert(zip(ids, vecs))               # Pinecone

def answer(question):
    ctx = index.query(gemini_embed(question), top_k=5)
    prompt = build_prompt(question, ctx)   # top-5 grounded context
    reply = gemini.chat("gemini-3.5-flash-lite", prompt)
    return reply, ctx.scores               # chunk-score transparency` },
      { title:"Results", body:[
        "A zero-setup research assistant that measurably reduces hallucination versus a prompt-only baseline, with grounded, verifiable answers — now on Vercel with no Streamlit sleep delays." ] }
    ]
  },
  "grant-eval": {
    group: "sheet", code: "A-04", short: "Grant eval",
    name: "AI Research Grant Evaluation & Monitoring System",
    title: "Grant Evaluation System",
    one: "Predicts whether a research grant gets accepted, shows exactly why, then tracks the funded project.",
    tagline: "A TF-IDF + RandomForest pipeline that predicts grant acceptance with a transparent score breakdown — then sets up, tracks and reports on funded projects, now live on Vercel with a hosted Turso database.",
    type: "NLP · Explainable AI", role: "ML Engineer & Data Scientist", built: "Nov 2025", year: "2025",
    status: "Live", platform: "Web app · Vercel + Turso", team: "Solo",
    visit: "https://grant-eval-vercel-anubhav9369s-projects.vercel.app/",
    source: "https://github.com/anubhav9369/Enhancing-Monitoring-and-Management-of-Research-Grants-Using-AI",
    cover: "assets/img/work/grant-eval-cover.webp", shot: "assets/img/work/grant-eval-live.webp",
    outcome: { v: "20/20", cap: "exact parity on a fixed test set" },
    note: "5 numbers, no black box",
    metrics: [ {v:"20/20",cap:"exact parity with the original app on a fixed test set"}, {v:"1,000",cap:"TF-IDF features feed the RandomForest"}, {v:"5",cap:"numbers in every explanation: base score + 4 boosts"} ],
    tech: ["TF-IDF","RandomForest","Scikit-learn","Next.js","Vercel","Turso"],
    sections: [
      { title:"Why I built this", body:[
        "Grant funding decisions carry huge stakes, yet the reasoning behind them is often opaque. Program administrators need predictions they can <em>defend to stakeholders</em>, not just a score.",
        "I set out to build a pipeline that was accurate <em>and</em> explainable end to end." ], img:"assets/img/work/grant-eval-1.webp" },
      { title:"How it works", body:[
        "A <em>TF-IDF</em> vectorizer (1,000 features) feeds a <em>scikit-learn RandomForest</em>, and hand-written heuristic boosts — prior publications, past grants, abstract quality, funding fit — adjust the model score into a final probability with a verdict band.",
        "The 'explanation' is a transparent breakdown of the base score plus each boost — a bar chart of five numbers, not a black box. Projects then live in a hosted <em>Turso</em> database: setup with phases, progress and budget tracking with rule-based issue flags, and a reports dashboard — all on <em>Next.js + Vercel</em>, no Streamlit sleep delays." ], file:"scoring.py", code:`from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_extraction.text import TfidfVectorizer

X = vectorizer.transform([title + ". " + abstract])  # TF-IDF, 1000 feats
p = model.predict_proba(X)[0][1]                     # RandomForest

# hand-written heuristic boosts (rule-based, transparent)
p += 0.15 * has_publications
p += 0.10 * (1 - exp(-0.3 * successful_grants))
p += 0.20 * abstract_quality + 0.10 * funding_fit
final = min(max(p, 0.0), 1.0)   # verdict: VERY HIGH / HIGH / MODERATE / LOW` },
      { title:"Results", body:[
        "Prediction logic ported verbatim from the original app — <em>20/20 exact parity</em> against the original code on a fixed test set — and now live on Vercel with projects stored in a hosted Turso database instead of a per-container SQLite file that reset on every sleep." ] }
    ]
  },
  "farmaish": {
    group: "build", code: "B-01", short: "Farmaish",
    name: "Farmaish — Vintage Indian Stereo Cassette Recorder",
    title: "Farmaish",
    one: "A vintage Indian stereo cassette recorder you can actually operate. Pick a tape, push play.",
    tagline: "A vintage Indian stereo cassette recorder you can actually operate. Pick a tape off the shelf, push it in, and the room it came from arrives around the deck.",
    type: "Web app · Music", role: "Full-stack Developer", built: "Aug 2026", year: "2026",
    status: "Live", platform: "Web app · Vercel", team: "Solo",
    visit: "https://farmaish-rose.vercel.app/", source: "https://github.com/anubhav9369/Farmaish",
    cover: "assets/img/work/farmaish-cover.webp", shot: "assets/img/work/farmaish-live.webp", loop: "assets/img/work/farmaish-loop.mp4",
    outcome: { v: "Aug 2026", cap: "live since" },
    note: "a desi tape deck for the browser",
    metrics: [ {v:"0",cap:"frameworks: vanilla JavaScript, HTML and CSS"}, {v:"2×",cap:"every tape's videos checked before shipping"}, {v:"Aug 2026",cap:"live on Vercel since"} ],
    tech: ["JavaScript","Web Audio","Vercel","Saavn API"],
    sections: [
      { title:"Why I built this", body:[
        "Farmaish is what you call the station to request a song — and that is exactly what this is: a desi tape deck for the browser.",
        "A vintage Indian stereo cassette recorder, rebuilt as a web app you can actually operate — tapes, buttons, tuning dial and all." ] },
      { title:"How it works", body:[
        "Pick a tape off the shelf — Salon Mix, Highway Tape and more — push it in, and the deck plays it while the room on screen changes to match the tape.",
        "Songs come from <em>YouTube and the Saavn API</em> (exact song IDs, so a search never drifts into a remix), with a Vercel serverless endpoint serving the Saavn calls. Vanilla JavaScript, HTML and CSS — no framework." ] },
      { title:"Results", body:[
        "Live at <em>farmaish-rose.vercel.app</em> since Aug 2026, with the full codebase public on GitHub. Every tape's videos were checked twice before shipping — once that the video exists, and once that it actually plays in an embed." ] }
    ]
  },
  "clackr": {
    group: "build", code: "B-02", short: "Clackr",
    name: "Clackr — Mechanical Keyboard Typing Test",
    title: "Clackr",
    one: "A typing test where every key has its own mechanical sound.",
    tagline: "A typing test where every key has its own sound. Per-key mechanical audio via the Web Audio API, multiple test modes, live WPM/accuracy stats, and an on-screen Mac keyboard — built to make typing feel physical.",
    type: "Web app", role: "Full-stack Developer & Designer", built: "Jun 2026", year: "2026",
    status: "Live", platform: "Web app · Vercel", team: "Solo",
    visit: "https://clackr-two.vercel.app/", source: "https://github.com/anubhav9369/Clackr",
    cover: "assets/img/work/clackr-cover.webp", shot: "assets/img/work/clackr-live.webp", loop: "assets/img/work/clackr-loop.mp4",
    outcome: { v: "8", cap: "themes, 4 test modes" },
    note: "every key, its own sound",
    metrics: [ {v:"4",cap:"test modes: time, words, quote, zen"}, {v:"6",cap:"synthesized switch profiles plus typewriter voices"}, {v:"8",cap:"themes, personal bests saved locally"} ],
    tech: ["React","TypeScript","Vite","Tailwind","Web Audio API","Vercel"],
    sections: [
      { title:"Why I built this", body:[
        "Most typing tests give you a WPM number and nothing else — no sound, no personality, no sense of <em>feel</em>. I use mechanical keyboards daily, and the silence of typing in a browser always bothered me.",
        "I wanted a typing test that felt physical: every keystroke producing the exact sound of a real switch, with stats that actually told a story." ], img:"assets/img/work/clackr-1.webp" },
      { title:"How it works", body:[
        "A recorded mechanical keyboard sound sprite plays the precise press/release audio for each physical key via the <em>Web Audio API</em>, alongside synthesized switch profiles (MX Blue/Brown/Red, Thock, Cream, Holy Panda) and typewriter voices.",
        "Test modes cover time, words, quote and zen — with live stats and a results screen charting WPM over time, consistency, and a full character breakdown. Built in <em>React + TypeScript + Vite + Tailwind</em>." ],
        file:"typing.ts", code:`// play the exact press/release sound for each key
const sprite = await loadAudioSprite("/sounds/mx-blue.json");

window.addEventListener("keydown", (e) => {
  if (e.repeat) return;
  const clip = sprite[e.code] ?? sprite.default;
  playSegment(clip.start, clip.dur);   // sub-frame latency
  keyboard.highlight(e.code);          // on-screen Mac keyboard
});

// live stats, updated every keystroke
setWpm(correctChars / 5 / (elapsed / 60));` },
      { title:"Results", body:[
        "8 themes, personal bests saved locally, a smooth caret, and a full results graph — a typing test that finally feels as good as it sounds. Deployed on Vercel." ] }
    ]
  },
  "spendly": {
    group: "build", code: "B-03", short: "Spendly",
    name: "Spendly — AI Personal Finance Mobile App",
    title: "Spendly",
    one: "A finance app that sorts your spending into 13 categories on its own.",
    tagline: "A cross-platform finance app with ML auto-categorisation across 13 spending categories, plus a full analytics suite — charts, budgets, alerts, and CSV/PDF export.",
    type: "Mobile app · ML", role: "Full-stack Mobile Developer", built: "Apr 2026", year: "2026",
    status: "Expo Go demo", platform: "iOS + Android · Expo", team: "Solo",
    visit: "", source: "https://github.com/anubhav9369",
    cover: "assets/img/work/spendly-cover.webp", shot: "assets/img/work/spendly-1.webp", phone: true,
    outcome: { v: "13", cap: "categories, auto-detected" },
    note: "Uber → Transport, automatically",
    metrics: [ {v:"13",cap:"spending categories detected by the model"}, {v:"7-day",cap:"charts plus month-over-month comparisons"}, {v:"CSV / PDF",cap:"export of every transaction"} ],
    tech: ["React Native","Expo","Firebase","TypeScript","Zustand"],
    sections: [
      { title:"Why I built this", body:[
        "Most finance apps either drown you in manual data entry or hide where your money actually goes. I wanted something that <em>categorised spending automatically</em> and turned raw transactions into clear insight.",
        "And it had to feel native on both platforms." ] },
      { title:"How it works", body:[
        "Built with <em>React Native + Expo</em>, <em>Firebase Auth</em>, and <em>Zustand</em> state management. An ML model auto-detects categories (e.g. \"Uber\" → Transport) across 13 spending categories.",
        "The analytics suite delivers 7-day charts, month-over-month comparisons, per-category budget progress with colour-coded overspend alerts, and CSV/PDF export." ], file:"categorize.ts", code:`// auto-categorise a transaction with the ML model
import { classify } from "@/lib/categorizer";

const tx = { merchant: "Uber", amount: 240 };
const category = await classify(tx.merchant);   // -> "Transport"

useBudgetStore.setState((s) => ({
  spend: { ...s.spend,
    [category]: s.spend[category] + tx.amount },
}));
// 13 categories - 7-day charts - CSV / PDF export` },
      { title:"Results", body:[
        "Deployed live via Expo Go with a QR-accessible demo — raw transaction data turned into actionable financial insight." ] }
    ]
  },
  "medisimplify": {
    group: "build", code: "B-04", short: "MediSimplify",
    name: "MediSimplify — Medical Report Simplifier",
    title: "MediSimplify",
    one: "Turns dense medical reports into plain English, even from a scanned PDF.",
    tagline: "Gemini 3.5 Flash-Lite that translates dense medical reports into plain English, with vision OCR for scanned PDFs and a zero-setup dual-view interface.",
    type: "NLP · Healthcare", role: "ML Engineer", built: "2026", year: "2026",
    status: "Live", platform: "Web app · Vercel", team: "Solo",
    visit: "https://medisimple-vercel-anubhav9369s-projects.vercel.app/", source: "https://github.com/anubhav9369/medisimple",
    cover: "assets/img/work/medisimplify-cover.webp", shot: "assets/img/work/medisimplify-live.webp",
    outcome: { v: "3", cap: "inputs: PDF, image, text" },
    note: "jargon in, plain English out",
    metrics: [ {v:"3",cap:"input types: PDF, image and text"}, {v:"6",cap:"rules in the plain-English rewrite prompt"}, {v:"8,000",cap:"character cap, with a safety filter"} ],
    tech: ["Gemini 3.5 Flash-Lite","Next.js","Vercel","OCR","Python"],
    sections: [
      { title:"Why I built this", body:[
        "Medical reports are written for clinicians, not patients. The jargon leaves people anxious and confused about their own health.",
        "I wanted a tool that turns that language into something <em>anyone can understand</em> — without losing the meaning." ], img:"assets/img/work/medisimplify-1.webp" },
      { title:"How it works", body:[
        "Scanned PDF pages are rendered to images and read by <em>Gemini 3.5 Flash-Lite</em> vision OCR; the same model then rewrites complex passages into plain English under a six-rule prompt, with an 8,000-character cap and a safety filter.",
        "A dual-view interface shows the original and the simplified text side by side — zero setup required." ], file:"simplify.py", code:`text = extract(pdf)                    # PyPDF2 / PyMuPDF
if scanned: text = gemini_ocr(pages)    # Gemini vision, 150 DPI

simple = gemini.generate(               # rewrite in plain English
    model="gemini-3.5-flash-lite",
    prompt=six_rule_prompt(text))       # 8,000-char cap, safety filter
# dual-view:  original  <->  simplified` },
      { title:"Results", body:[
        "Complex medical reports, readable in seconds — accepting PDF, image and text input through one clean interface, now on Vercel with no Streamlit sleep delays." ] }
    ]
  },
  "resume-ai": {
    group: "build", code: "B-05", short: "ResumeAI",
    name: "ResumeAI — Intelligent Resume Analyzer",
    title: "ResumeAI",
    one: "Reads a resume PDF and returns an ATS score, best-fit roles and interview questions.",
    tagline: "An AI resume-analysis chatbot built on Gemini 3.5 Flash-Lite, with ATS compatibility scoring, best-fit role recommendations, an interview-question generator, and per-query cost/latency tracking.",
    type: "GenAI · LLM app", role: "ML Engineer", built: "Mar 2026", year: "2026",
    status: "Live", platform: "Web app · Vercel", team: "Solo",
    visit: "https://resume-ai-vercel-anubhav9369s-projects.vercel.app/", source: "https://github.com/anubhav9369/resume-ai-chatbot",
    cover: "assets/img/work/resumeai-cover.webp", shot: "assets/img/work/resume-ai-live.webp",
    outcome: { v: "3", cap: "prompt strategies compared" },
    note: "zero-shot vs few-shot vs CoT",
    metrics: [ {v:"3",cap:"prompt strategies benchmarked head to head"}, {v:"4",cap:"outputs: ATS score, gaps, roles, interview questions"}, {v:"per query",cap:"cost and latency logged"} ],
    tech: ["Gemini 3.5 Flash-Lite","Next.js","Vercel","PyMuPDF","Prompt Engineering","tiktoken"],
    sections: [
      { title:"Why I built this", body:[
        "Resume feedback online is generic and rarely tells you what actually matters — whether you'll pass an ATS, which roles you fit, or how to prep for the interview that follows.",
        "I wanted a tool that gave <em>measurable</em>, structured analysis, and that let me compare prompting strategies head to head on cost, latency and quality." ], img:"assets/img/work/resumeai-1.webp" },
      { title:"How it works", body:[
        "A PDF resume is parsed with <em>PyMuPDF</em>, sectioned by a custom loader, then run through one of three prompt strategies — Zero-Shot, Few-Shot, or Chain-of-Thought — against <em>Gemini 3.5 Flash-Lite</em>.",
        "The app benchmarks each strategy and returns an ATS score, strengths and gaps, best-fit roles, and generated interview questions — tracking cost and latency per query." ],
        file:"analyze.py", code:`import fitz  # PyMuPDF

text = fitz.open(stream=pdf).get_text()
sections = ResumeLoader(text).parse()

resp = client.chat.completions.create(
    model="gemini-3.5-flash-lite",    # Gemini OpenAI-compatible API
    messages=build_prompt(sections, strategy="few_shot"),
    temperature=0.2, max_tokens=800)

analysis = extract_json(resp)        # ATS score, strengths, gaps, roles
# logs cost + latency for every query` },
      { title:"Results", body:[
        "A live Vercel app that turns a raw PDF into structured, actionable insight — ATS score, role fit, and interview prep — with transparent benchmarks across three prompting strategies." ] }
    ]
  },
  "ghar": {
    group: "build", code: "B-06", short: "Ghar",
    name: "Ghar — A Little Home on Your Screen",
    title: "Ghar",
    one: "Maa leans in from the top of your screen with reminders in the language you grew up hearing.",
    tagline: "A little home on your screen — Maa leans in from the top of your display with gentle reminders in the language you grew up hearing.",
    type: "Desktop app · Companion", role: "Full-stack Developer", built: "Sep 2026", year: "2026",
    status: "Open source", platform: "macOS + Windows · Tauri", team: "Solo",
    visit: "", source: "https://github.com/anubhav9369/Ghar",
    cover: "assets/img/work/ghar-cover.webp", shot: "assets/img/work/ghar-live.webp", loop: "assets/img/work/ghar-loop.mp4", desktop: true,
    outcome: { v: "11", cap: "language packs, romanized" },
    note: "Maa, from the top of your screen",
    metrics: [ {v:"11",cap:"romanized Indian language packs, Hindi to Assamese"}, {v:"10 × 8",cap:"mom designs, eight expressions each"}, {v:"0",cap:"accounts, ads or analytics — local-first"} ],
    tech: ["Tauri 2","Rust","TypeScript","Vite"],
    sections: [
      { title:"Why I built this", body:[
        "Reminder apps nag like software. The voice that actually gets you to drink water, sit straight and call home is not a notification — it is <em>Maa</em>.",
        "Ghar is a free desktop companion for macOS and Windows: an Indian mom leans in from the top edge of your screen — aligned with the notch on Macs that have one — with short, affectionate reminders in romanized Hindi, Tamil, Malayalam, Kannada, Telugu, Bengali, Marathi, Gujarati, Punjabi, Odia or Assamese. Deliberately local-first: no account, no ads, no analytics, no cloud backend." ] },
      { title:"How it works", body:[
        "The split is intentional: <em>Rust decides when</em> a reminder is due, <em>TypeScript decides what she says and how she looks</em>. Adding a language never touches the OS code.",
        "Rust watches the real triggers — low battery, charger connected, water, meals, posture, movement breaks, long screen sessions, bedtime, birthdays and custom repeating reminders — and emits a stable reminder ID. The overlay looks the line up in the active language pack and picks one of 10 mom designs and 8 expressions.",
        "A transparent top-edge overlay, menu-bar / system-tray controls, quiet hours, idle detection and launch at login make her feel native, while <em>Tauri 2</em> keeps the always-running app far smaller than an Electron bundle." ],
        file:"overlay.ts", code:`await listen<ReminderEvent>(REMINDER_EVENT, async ({ payload }) => {
  if (settings.paused) return;

  // A reminder arriving while she is already out replaces the current one:
  // stacking two bubbles would be worse than dropping the older message.
  clearPhaseTimer();
  try {
    await deliver(payload);
  } catch (error) {
    console.error("[ghar] delivery failed.", error);
  }
});` },
      { title:"Results", body:[
        "At <em>v0.4.3</em> with universal macOS and Windows installers built, and the full source public on GitHub. Weather reminders are written but honestly marked <em>coming later</em> in the app — they need a privacy-conscious location design before they ship, and Ghar does not phone home for anything." ] }
    ]
  }
};
window.ORDER = ["brain-tumor","misinformation","papermind","grant-eval","farmaish","clackr","spendly","medisimplify","resume-ai","ghar"];
