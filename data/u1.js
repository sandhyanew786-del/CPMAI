UNITS.push({
id:"u1", num:1, title:"Matching AI With Business Needs", phase:"Phase I – Business Understanding",
domain:"Identify Business Needs and Solutions",
intro:"Decide whether AI is the right tool, map the problem to an AI pattern, run the Go/No-Go check, set ROI and performance targets, scope a pilot, build the team, and surface trustworthy-AI risks.",
lessons:[
{t:"Is AI the right fit?",p:[
"Intelligence has three core aspects — the three Ps: Perception (sensing and interpreting data), Prediction (anticipating what comes next), and Planning (deciding how to act). Together they form a feedback loop.",
"AI suits problems needing those aspects: classifying unstructured data, handling vague human language, personalisation, finding hidden patterns, predicting trends, autonomy, and scenario/game planning.",
"Probabilistic systems: the same input can give different outputs; outcomes are expressed as probabilities (ML models, weather). Use a cognitive approach when there is variability, vagueness or need for context.",
"Deterministic systems: the same input always gives the same output via fixed rules. If the process and responses are known in advance, use rules or traditional programming — not AI.",
"Good GenAI uses: content generation, rapid design iteration, human augmentation, synthetic data for training, virtual avatars, and chat-style access to existing documents and data.",
"Augmented intelligence = humans + AI. Humans bring intuition, emotional intelligence, common sense, creativity; machines bring large-scale data processing and probabilistic reasoning. Both can carry bias."
]},
{t:"When NOT to use AI",p:[
"Repetitive, deterministic tasks (use automation / RPA / rules).",
"Formulaic analytics — if a formula solves it, there's nothing for a machine to learn (use BI tools).",
"Systems needing 100% accuracy — AI gives probabilities, not guarantees.",
"No training data available — that is a data problem to solve first.",
"When hiring a person is cheaper and quicker.",
"Using AI just because it is trendy.",
"Checklist that points away from AI: same inputs and outputs every time; need for exact repetition; little variability; zero tolerance for wrong results; unclear problem definition.",
"Use AI when you cannot code the rules or cannot scale with people/automation: content generation, sentiment, translation, recognition, autonomy, hyper-personalisation, dynamic customer service, anomaly/fraud detection, predictive maintenance."
]},
{t:"The DIKUW pyramid",p:[
"Data → Information → Knowledge → Understanding → Wisdom: value rises as you climb.",
"Data: raw facts. Information: data organised meaningfully (reports, dashboards). Knowledge: the 'how' — patterns, predictions, smart automation. Understanding: deeper reasoning (still developing in AI). Wisdom: judgement — still human.",
"The AI sweet spot is the KNOWLEDGE level, where ML recognises complex patterns and automates decisions. Stopping at information (just reporting) sets the bar too low.",
"GenAI also sits at the knowledge level — it predicts but does not truly understand, which is why it can hallucinate."
]},
{t:"Mapping problems to patterns",p:[
"Start from the business problem and desired outcome, then choose the AI pattern(s) — never pick a pattern first and hunt for a use.",
"Strategic questions: what problem, why AI, what data, how will we measure success, what risks, does it meet a short-term need?",
"If a simpler approach removes risk and complexity, especially for a short-term need, prefer it."
]},
{t:"The AI Go/No-Go decision",p:[
"Ask the key questions at the START, not the end. Nine 'traffic lights' in three groups of three — all must be green (Go).",
"Business feasibility: (1) Is there a clear problem definition tied to business objectives? (2) Is the business/product owner willing to put the solution into production and use it? (3) Does the solution give enough ROI or impact?",
"Data feasibility: (4) Is the data available and does it measure what you need? (5) Is there enough quantity? (6) Can you access it, and is quality sufficient?",
"Implementation/execution feasibility: (7) Do you have the technology and skills? (8) Can you deliver in the required time? (9) Can the model be used where it is intended (operationalisation location)?",
"Any red light: stop, redesign or revisit. Data feasibility is revisited in Phase II.",
"Example No-Go: an AI model for staff promotions — high explainability and anti-discrimination requirements, legal risk, and trust issues mean it fails Phase I without major redesign."
]},
{t:"ROI and success metrics",p:[
"Start with the specific goal/ROI, then select the pattern. ROI can be cost savings, time savings, revenue, reduced risk, efficiency, observability, security.",
"Define minimum acceptable performance: what thresholds are unacceptable? Which errors matter more — false positives or false negatives? What if metrics are missed — is there a plan, and a point to stop?",
"If you cannot tolerate many mistakes, prefer an augmented (human-in-the-loop) solution.",
"Different patterns have different time-to-ROI; aim for quick wins first to build value and team expertise.",
"Vendor hype and product mismatch cause failures: unrealistic expectations about what AI can do. Think big, start small, iterate.",
"Models trained on data that does not reflect reality fail in the field — e.g. a medical imaging model that excelled at one hospital but degraded on another hospital's older equipment and protocols."
]},
{t:"Scoping: pilots, not proofs of concept",p:[
"Identify the smallest deliverable that gives quick ROI; start with smaller, lower-risk pattern components; use smaller, higher-value data sets.",
"The proof-of-concept trap: a demo in an ideal, controlled environment with limited data that is then thrown away.",
"Prefer a real-world PILOT (MVP) with real data and real users, including people unfamiliar with the AI. Find issues early and iterate rather than restart.",
"A separate PoC is fine only for learning (e.g. upskilling the team) — it doesn't solve a real problem."
]},
{t:"Don't build what you can reuse",p:[
"Pretrained models are already trained on large data for a specific task (object detection, face recognition, sentiment, LLMs). Use as-is, or adapt with TRANSFER LEARNING (e.g. bird-recognition model adapted for radiology images).",
"Reasons to use pretrained: lack of data, compute cost, skills gaps, time. Selection factors: relevance, inference time, model size.",
"Foundation models are large, general-purpose models (LLMs, vision models). Use them out of the box for generic tasks (summarisation, classification, sentiment, Q&A) or FINE-TUNE with smaller domain data for specialised needs.",
"Foundation models speed up Conversational, Recognition, Patterns & Anomalies and Predictive patterns, but are poor for fast real-time autonomous systems and general reinforcement learning."
]},
{t:"The AI project team",p:[
"Four areas: Business (line-of-business, business analyst, solution architect), Data science, Data engineering (data/systems/cloud engineers), and Operationalization.",
"Flow: business gives requirements to data science → data science states data needs to data engineering → data engineering supplies data → models go to operationalization → deployed solution returns to business.",
"Involve data engineering EARLY — many projects stall because they cannot access the data.",
"Build a diverse team for different perspectives."
]},
{t:"Project-specific AI risks",p:[
"Address all five trustworthy layers in Phase I: ethical, responsible (privacy, misuse, contestability), transparent, governed, explainable.",
"Explainability need depends on stakes: low for recommendations, high for lending, hiring, healthcare. If high explainability is required, deep learning may be a poor choice.",
"GenAI risks: hallucination, IP misappropriation, inappropriate responses, prompt-injection attacks, and leaking private data into public LLMs. Always validate GenAI outputs."
]}
],
terms:[
["Three Ps","Perception, Prediction, Planning — the core aspects of intelligence."],
["DIKUW","Data, Information, Knowledge, Understanding, Wisdom. AI's sweet spot is Knowledge."],
["Go/No-Go","Nine questions across business, data, and implementation feasibility; all must be 'yes'."],
["Transfer learning","Adapting a pretrained model to a related task with less data."],
["Fine-tuning","Further training a foundation model on smaller domain-specific data."],
["PoC trap","Investing in a throwaway demo in ideal conditions instead of a real-world pilot."]
],
qs:[
{q:"A finance team wants to automatically approve every invoice under $500 from approved vendors. The rule never changes. What is the best approach?",o:["Train a deep learning model","Use rule-based automation such as RPA","Build a GenAI agent","Use reinforcement learning"],a:[1],e:"Deterministic, repetitive, rule-based tasks are best handled by automation, not AI."},
{q:"Which characteristic suggests a problem is a GOOD fit for AI?",o:["Same inputs and outputs every time","Need for 100% accuracy","High variability that cannot easily be coded as rules","A simple formula solves it"],a:[2],e:"AI fits problems with variability and ambiguity where rules cannot be coded."},
{q:"On the DIKUW pyramid, where is the 'sweet spot' for current AI projects?",o:["Data","Information","Knowledge","Wisdom"],a:[2],e:"ML shines at the knowledge level — patterns, predictions and smart automation."},
{q:"A team proposes an 'AI project' that only aggregates sales data into a monthly dashboard. Using DIKUW, what is the issue?",o:["It aims at the wisdom level","It stops at the information level and sets the bar too low","It is at the understanding level, which AI can't reach","Dashboards always need deep learning"],a:[1],e:"Organising and reporting data is the information level; real AI value is at knowledge and above."},
{q:"Which set correctly lists the three Go/No-Go feasibility groups?",o:["Business, data, implementation/execution","Ethics, legal, technical","Cost, schedule, scope","People, process, technology"],a:[0],e:"The nine Go/No-Go questions are grouped into business, data and implementation feasibility."},
{q:"During Go/No-Go, the product owner says they are not sure they will ever put the model into production. What should you mark?",o:["Go — it can be decided later","No-Go on business feasibility","No-Go on data feasibility","Go, but add more data"],a:[1],e:"Willingness to implement and use the solution is a business feasibility question; 'no' means No-Go."},
{q:"The model must be deployed on offline handheld devices, but the team can only run it in the cloud. Which Go/No-Go area fails?",o:["Business feasibility","Data feasibility","Implementation/execution feasibility","Ethical AI"],a:[2],e:"Whether the model can be operationalised where needed is part of implementation feasibility."},
{q:"A sponsor wants to start by choosing the 'Recognition' pattern and then find a business case. What is the correct order?",o:["Choose the pattern first","Define the business goal and ROI first, then select the pattern","Choose a vendor first","Collect all data first"],a:[1],e:"Start with specific goals and desired ROI, then select the most suitable AI pattern."},
{q:"A medical imaging model scored brilliantly at one hospital but degraded at another with older scanners. What pitfall does this show?",o:["Vendor hype","Models or data that do not reflect real-world conditions","Too much explainability","Wrong ROI metric"],a:[1],e:"Training data that doesn't represent real operating conditions leads to failure in the field."},
{q:"Which approach does CPMAI recommend over a throwaway proof of concept?",o:["A larger proof of concept","A real-world pilot / MVP with real data and users","A waterfall plan","Waiting for AGI"],a:[1],e:"CPMAI recommends going straight to a real-world pilot to avoid the PoC trap."},
{q:"When is a standalone proof of concept acceptable?",o:["Never","When the purpose is team learning and upskilling","When ROI is very high","When data is unavailable"],a:[1],e:"A PoC is fine for learning, but it doesn't solve a real business problem."},
{q:"A company needs a sentiment-analysis capability quickly with no labelled data and a small team. Best option?",o:["Train a model from scratch","Use a pretrained or foundation model","Hire 20 labellers first","Use RPA"],a:[1],e:"Pretrained/foundation models avoid the cost, data and skill needs of training from scratch."},
{q:"A pretrained bird-recognition model is adapted to classify radiology images. This is called:",o:["Fine-tuning a chatbot","Transfer learning","Ensembling","Data augmentation"],a:[1],e:"Transfer learning adapts a model trained on one task to a related task."},
{q:"Which TWO are valid considerations when selecting a pretrained model? (Choose two.)",o:["Model relevance to the task","The vendor's logo","Inference time","How popular it is on social media"],a:[0,2],m:true,e:"Relevance, inference time and model size are key selection factors."},
{q:"For which pattern are foundation models generally LEAST suitable?",o:["Conversational","Recognition","Real-time autonomous systems","Patterns & Anomalies"],a:[2],e:"LLMs and foundation models are not good for fast real-time autonomy or general reinforcement learning."},
{q:"A fraud model must catch fraud, and missing fraud is far costlier than a false alarm. Which question should be settled in Phase I?",o:["Which programming language to use","Whether false negatives or false positives are more acceptable","Which cloud vendor to use","How many sprints to run"],a:[1],e:"Phase I defines acceptable performance, including sensitivity to different error types."},
{q:"If the business cannot tolerate many model mistakes, what does CPMAI suggest?",o:["Fully autonomous AI","An augmented, human-in-the-loop solution","Cancel all AI","Use more GPUs"],a:[1],e:"When error tolerance is low, an augmented solution is safer."},
{q:"Which team area should be engaged early to avoid being blocked by data access problems?",o:["Marketing","Data engineering","Legal only","End users only"],a:[1],e:"Many projects stall because they did not involve the data team and couldn't access data."},
{q:"What are the four main areas of an AI project team in CPMAI?",o:["Business, data science, data engineering, operationalization","Sales, marketing, HR, finance","Developers, testers, designers, PMO","Legal, audit, risk, compliance"],a:[0],e:"Those four areas cover requirements, modelling, data supply, and deployment."},
{q:"An HR team wants an AI to decide promotions automatically. Explainability is weak and anti-discrimination law applies. The best Phase I outcome is:",o:["Go — HR data is available","No-Go until significant redesign and risk mitigation","Go with a black-box model","Skip to Phase IV"],a:[1],e:"High-stakes, low-explainability decisions with legal risk fail Phase I without redesign."},
{q:"Which TWO are GenAI-specific risks to raise in Phase I? (Choose two.)",o:["Hallucination","Prompt injection attacks","Too few patterns","Deterministic outputs"],a:[0,1],m:true,e:"GenAI risks include hallucination, prompt injection, IP issues, inappropriate responses and private-data leakage."},
{q:"Why does GenAI hallucinate according to the DIKUW view?",o:["It operates at the wisdom level","It operates at the knowledge level — it predicts without true understanding","It has no training data","It is deterministic"],a:[1],e:"GenAI predicts likely output but lacks true understanding, so it can produce false content."},
{q:"A loan approval model needs to explain every decision to regulators. What does this imply about algorithm choice?",o:["Deep learning is ideal","Prefer more explainable algorithms, or add interpretability methods","Explainability is irrelevant","Use GenAI"],a:[1],e:"High explainability needs may rule out black-box deep learning or require explainability techniques."},
{q:"Which BEST describes augmented intelligence?",o:["AI replacing humans entirely","Humans and AI combining strengths to perform tasks better","Robots in factories","Rule-based automation"],a:[1],e:"Augmented intelligence pairs human intuition and creativity with machine data processing."},
{q:"In a probabilistic system:",o:["The same input always gives the same output","The same input can produce different outputs described by probabilities","No randomness exists","Rules are fully predefined"],a:[1],e:"Probabilistic systems involve uncertainty; ML models are probabilistic."},
{q:"For an AI program with several components (chatbot, image recognition, autonomous robot), where should you start?",o:["The most complex autonomous part","Smaller, lower-risk components that deliver immediate benefit","All at once","Whatever the vendor recommends"],a:[1],e:"Prioritise small, low-risk, quick-ROI pieces, then move to complex long-term problems."},
{q:"Which of these is a form of ROI that Phase I may target? (Choose two.)",o:["Time savings","Cost savings","Number of model layers","Size of the data lake"],a:[0,1],m:true,e:"ROI may be cost savings, time savings, revenue, reduced risk, efficiency, etc."},
{q:"A vendor promises their AI will 'solve all customer service issues out of the box.' What is the main risk?",o:["Vendor hype leading to product mismatch and unrealistic expectations","Too much explainability","Overly small scope","Lack of compute"],a:[0],e:"Vendor-driven misalignment and unrealistic expectations are common failure causes."},
{q:"Phase I Go/No-Go shows unclear answers to several key questions. What should the PM do?",o:["Proceed and see","Not move forward until there are clear answers","Move to Phase IV to test","Ask the vendor to decide"],a:[1],e:"Do not move forward without clear answers to key Phase I questions."},
{q:"A team wants to summarise thousands of internal policy documents. The fastest sensible approach is to:",o:["Build a new language model from scratch","Use a foundation model/LLM out of the box, fine-tuning only if needed","Hire manual summarisers","Use a deterministic rules engine"],a:[1],e:"Generic NLP tasks like summarisation can usually be done with foundation models out of the box."}
]
});
