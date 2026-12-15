UNITS.push({
id:"u0", num:0, title:"The Need for AI Project Management", phase:"Foundations",
domain:"Support Responsible and Trustworthy AI Efforts",
intro:"Why AI matters now, the seven patterns of AI, why AI projects fail, the five layers of trustworthy AI, and how CPMAI blends CRISP-DM with agile.",
lessons:[
{t:"Why AI now",p:[
"Many organisations still run on manual, paper-heavy processes. AI is the lever for getting past that digital-transformation barrier by taking on tedious, data-heavy, fast-decision work.",
"Customers want always-on, personalised, low-friction service; businesses want lower cost, less manual data handling, and decisions based on real-time data. Only intelligent systems can serve both.",
"CPMAI's working definition of AI: machine behaviour and function that exhibits human-like intelligence and behaviour. There is no single universal definition (the term dates from the 1956 Dartmouth workshop).",
"Machine learning (ML) is a subset of AI that learns from data: supervised (training), unsupervised (discovery), reinforcement (trial and error). Deep learning is ML using multi-layer neural networks. Generative AI uses learned patterns to create new text, images, video, or synthetic data.",
"Narrow AI handles one task or a small set of related tasks — all AI in use today is narrow. AGI (human-level on any task) and ASI (superhuman) are research goals, not reality.",
"Structured data lives in rows and columns (databases, spreadsheets). Unstructured data (documents, images, audio, video) needs AI/ML to interpret it.",
"Growth drivers: much more data, better big-data tooling, cheap near-unlimited compute, faster-improving algorithms, plus heavy investment from tech firms and governments."
]},
{t:"Busting AI myths",p:[
"We are in the era of narrow AI, not super-intelligent machines.",
"AI is not just robots or self-driving cars; many robots are simply programmed automation.",
"Sometimes plain analytics or statistics is enough — only use AI where it adds value.",
"Automation = programmed repetitive tasks. Autonomous = handles dynamic, complex tasks with little or no human involvement.",
"AI ⊃ ML ⊃ Deep learning — related, not synonyms.",
"AI does not always need huge data; simple recommenders or chatbots may need little. Large foundation models need a lot.",
"There is no off-the-shelf general-purpose AI for every need. AI systems are driven by data, not just functionality — you build with data specific to your goals."
]},
{t:"The seven patterns of AI",p:[
"Conversational & Human Interaction — machines and people communicating in natural language (chatbots, voice assistants, content generation, sentiment analysis, translation).",
"Recognition — identifying things in unstructured data: images, faces, sound, handwriting, gestures.",
"Predictive Analytics & Decision Support — using past data to predict outcomes and help humans decide (pricing, failure prediction, fraud, risk). The human stays in the decision.",
"Goal-Driven Systems — reinforcement learning / trial and error to find the optimal solution (games, simulations, resource optimisation, bidding, robo-advising).",
"Hyper-Personalization — a unique, evolving profile per individual (personalised treatment, finance plans, learning paths). Watch for bias in behaviour profiling.",
"Autonomous Systems — physical or software systems that achieve goals with minimal human involvement (vehicles, robots, autonomous software). Often wrongly treated as the whole of AI.",
"Patterns & Anomalies — finding groupings in data and the outliers that break them (fraud, cybersecurity, outlier detection, time-series prediction).",
"Real applications usually combine patterns: e.g. a product recommender uses Hyper-Personalization + Patterns & Anomalies; a factory cobot uses Autonomous + Recognition + Goal-Driven.",
"Knowing the pattern tells you the risks, data needs, ROI and effort. Key questions: what problem needs AI, where will data come from, how will we judge success, why AI instead of another approach, what are the risks?"
]},
{t:"Why AI projects fail",p:[
"Roughly 70–85% of AI projects are expected to fail, and only a minority of pilots reach full production.",
"Three main failure categories: (1) treating AI like an application-development project, (2) data issues, (3) not handling AI-specific issues.",
"AI projects are data-centric — roughly 80% a data problem, 20% functionality. A chatbot can 'work' functionally yet give useless answers if trained on the wrong data.",
"Data projects vs application projects: you cannot fully control data; data quality and quantity drive outcomes; results are variable; most effort goes into data preparation; estimates are harder.",
"Data issues: constantly changing data, governance/security, data ownership, ongoing quality management, conflicting sources, distributed tooling.",
"AI-specific issues: proofs of concept built on unrealistic data (pilot in the real world instead), insufficient data quality/quantity, and failing to keep models updated as the real world changes.",
"Projects also fail when they cannot win the trust of customers, stakeholders, and staff."
]},
{t:"Fears and concerns",p:[
"Emotional fears (AI taking over, job loss, loss of privacy, power concentrated in a few hands) are hard to argue away but must be recognised to get buy-in.",
"Rational concerns: black-box lack of transparency, fraud and deepfakes, bias and algorithmic discrimination applied at scale, data privacy and usage, and laws lagging behind technology.",
"Mitigations for bias and opacity: diverse, representative training data; human supervision for decisions affecting lives or livelihoods; a named accountable human; an appeal route; ongoing bias management; and monitoring for drift."
]},
{t:"The five layers of trustworthy AI",p:[
"1. Ethical AI — societal values and guidelines: do no harm, fairness, dignity, inclusion, human agency, oversight, sustainability. Addresses safety threats, fraud/misuse, inadequate practices, and lack of transparency.",
"2. Responsible AI — laws and regulations: lawful use, secure technology, human accountability, handling malfunctions (who monitors, who turns it off), and validating decisions to limit algorithmic discrimination (human in the loop, appeal routes).",
"3. Transparent AI — visibility. Two levels: algorithmic explainability (how the model decided) and systemic transparency (visibility into the whole system: data, components, human choices). Systemic elements: system transparency, bias measurement & mitigation, open systems, disclosure & consent (tell people they are dealing with AI; allow opt-out).",
"4. Governed AI — the controls and processes: audits, risk assessment, bias mitigation, contesting results, continuous quality checks, regulation, certifications, training. Governance makes the ethical/responsible/transparent commitments real.",
"5. Interpretable & Explainable AI — technical: choose more explainable algorithms where possible; provide explainability, interpretability, and root-cause explanations.",
"Spectrum: Ethical = societal → Responsible = societal/systemic → Transparent & Governed = systemic → Explainable = technical.",
"The framework is a flexible set of guidelines and questions to tailor to each organisation and project — not a rigid rulebook."
]},
{t:"Agile, CRISP-DM and CPMAI",p:[
"Agile shortens delivery, handles change and focuses on value — but it is not data-centric.",
"Adapting agile for AI: define what an iteration delivers, where data collection fits, how to manage training/retraining cost, how to test data sets. Use a data-aware product owner ('agile data owner') and scrum master; include data scientists, engineers, analysts, and governance owners.",
"CRISP-DM (1999) is data-centric but was not built for AI or for agile iteration.",
"CPMAI is a vendor-neutral, data-first, iterative methodology that extends CRISP-DM with AI-specific tasks, agile practices and DataOps, guided by the seven patterns and the trustworthy AI framework.",
"Six phases: I Business Understanding → II Data Understanding → III Data Preparation → IV Model Development → V Model Evaluation → VI Model Operationalization. You can loop back to any earlier phase at any time."
]},
{t:"The six CPMAI phases at a glance",p:[
"I Business Understanding — AI-specific business requirements, the AI Go/No-Go questions (all must be 'yes'), ethical and responsible requirements, KPIs.",
"II Data Understanding — data requirements, sources, data quality, and the overall data environment.",
"III Data Preparation — collection and ingestion, cleaning, preparation/transformation, labelling and annotation.",
"IV Model Development — train, tune, build ensembles.",
"V Model Evaluation — validate and test, check performance, retrain until targets are met.",
"VI Model Operationalization — decide where the model runs, monitor continuously, optimise, govern."
]}
],
terms:[
["Narrow AI","AI that handles a single task or a small set of related tasks; all current AI."],
["AGI","Artificial general intelligence: any cognitive task at human level or above. Not yet achieved."],
["Algorithmic discrimination","Unfair outcomes produced when a model learns bias from its training data."],
["Drift","Change in data or model behaviour over time that degrades performance or increases bias."],
["Systemic transparency","Visibility into the whole AI system — data, components, human decisions — even when the algorithm itself is not explainable."],
["CRISP-DM","Cross-Industry Standard Process for Data Mining (1999); the data-centric base that CPMAI extends."]
],
qs:[
{q:"A retailer wants to show each shopper products tailored to their past purchases and browsing. Which AI pattern is the primary fit?",o:["Recognition","Hyper-Personalization","Goal-Driven Systems","Autonomous Systems"],a:[1],e:"Building an evolving profile per individual to tailor offers is Hyper-Personalization."},
{q:"A bank wants AI to flag card transactions that do not fit a customer's usual spending. Which pattern is this?",o:["Patterns & Anomalies","Conversational & Human Interaction","Hyper-Personalization","Autonomous Systems"],a:[0],e:"Detecting outliers from normal behaviour is the Patterns & Anomalies pattern."},
{q:"A logistics firm wants a system that learns, through trial and error in simulation, the cheapest way to allocate trucks. Which pattern fits best?",o:["Predictive Analytics & Decision Support","Recognition","Goal-Driven Systems","Patterns & Anomalies"],a:[2],e:"Reinforcement learning to find an optimal solution by trial and error is Goal-Driven Systems."},
{q:"A sponsor says: 'Our chatbot is finished — it answers every question it gets.' Users complain the answers are irrelevant. What core misunderstanding does this show?",o:["The team chose the wrong AI pattern","The project was treated as application development rather than a data project","The chatbot needs more compute","Agile was used instead of waterfall"],a:[1],e:"Functionality working is not enough; AI output quality depends on the right data and training. Treating AI as an app project is the top failure reason."},
{q:"Which statement about automation and autonomy is correct?",o:["They mean the same thing","Automation handles dynamic, unpredictable tasks","Autonomous systems handle dynamic or complex tasks with minimal human involvement","Autonomous systems always need constant human supervision"],a:[2],e:"Automation repeats programmed tasks; autonomous systems handle dynamic situations with little or no human involvement."},
{q:"A team builds a proof of concept on a clean, curated sample. It works in the lab but fails when deployed. Which AI-specific failure does this illustrate?",o:["Focusing on proofs of concept trained on data that does not reflect the real world","Using too many AI patterns","Lack of a scrum master","Choosing deep learning"],a:[0],e:"Proofs of concept on unrealistic data often fail in production; CPMAI favours real-world pilots."},
{q:"In which CPMAI phase do you answer the AI Go/No-Go questions?",o:["Data Understanding","Business Understanding","Model Evaluation","Model Operationalization"],a:[1],e:"The Go/No-Go assessment belongs to Phase I, Business Understanding."},
{q:"Which phase focuses on data sources, data quality understanding, and the overall data environment?",o:["Business Understanding","Data Understanding","Data Preparation","Model Development"],a:[1],e:"Phase II, Data Understanding, covers data requirements, sources, quality and environment."},
{q:"Data labelling and annotation take place in which CPMAI phase?",o:["Data Understanding","Data Preparation","Model Development","Model Evaluation"],a:[1],e:"Phase III, Data Preparation, includes collection, cleaning, transformation, and labelling/annotation."},
{q:"A model in production is losing accuracy as customer behaviour changes. Which phase owns the activity of noticing this?",o:["Business Understanding","Model Development","Model Operationalization","Data Preparation"],a:[2],e:"Continuous monitoring is part of Phase VI, Model Operationalization."},
{q:"Which statement best describes the comprehensive trustworthy AI framework?",o:["A strict rulebook every project must follow in full","Flexible guidelines and questions to tailor to each organisation and project","A mandate to open-source all models","A requirement to publish all model internals publicly"],a:[1],e:"The framework is a set of questions and guidelines you select from to fit your needs."},
{q:"Which trustworthy AI layer is most directly about complying with laws and regulations and assigning human accountability?",o:["Ethical AI","Responsible AI","Transparent AI","Interpretable & Explainable AI"],a:[1],e:"Responsible AI deals with laws, regulation, secure technology, and human accountability."},
{q:"A team cannot explain how its deep learning model weights inputs, but it documents data sources, configurations, and who approved changes. Which concept is it practising?",o:["Algorithmic explainability","Systemic transparency","Hyper-Personalization","Data labelling"],a:[1],e:"Systemic transparency gives visibility into the whole system even when the algorithm is a black box."},
{q:"Telling users they are talking to a bot and letting them opt out supports which element of transparency?",o:["Open systems","Disclosure and consent","Bias measurement","Root-cause explanation"],a:[1],e:"Disclosure and consent means informing people they are interacting with AI and allowing opt-out."},
{q:"Audits, contesting results, continuous quality checks and third-party certification belong to which layer?",o:["Ethical AI","Governed AI","Transparent AI","Responsible AI"],a:[1],e:"Governed AI is the layer of controls, processes, audits and measurement."},
{q:"Where does the Interpretable & Explainable AI layer sit on the societal–systemic–technical spectrum?",o:["Societal","Systemic","Technical","Between societal and systemic"],a:[2],e:"Explainability is the technical end: algorithmic explainability, interpretability and root-cause analysis."},
{q:"A loan-approval model may affect people's livelihoods. Which TWO measures best mitigate bias and opacity? (Choose two.)",o:["Keep a human in the loop to review decisions","Use only the largest available data set regardless of representation","Provide a way for applicants to appeal AI decisions","Remove all human oversight to avoid inconsistency"],a:[0,2],m:true,e:"Human oversight and an appeal route are key mitigations for decisions affecting lives or livelihoods."},
{q:"Why is agile alone not enough for AI projects?",o:["Agile cannot deliver iteratively","Agile is not data-centric","Agile forbids stakeholder feedback","Agile requires waterfall documents"],a:[1],e:"Agile handles delivery and change but does not specify how to manage data pipelines and preparation."},
{q:"CPMAI extends which earlier methodology with AI-specific tasks and agile practices?",o:["PRINCE2","Six Sigma DMAIC","CRISP-DM","ITIL"],a:[2],e:"CPMAI builds on CRISP-DM, adding AI/ML-specific steps, agile and DataOps."},
{q:"When adapting scrum roles for AI, the product owner should be reimagined as:",o:["A data owner who understands the data life cycle from collection to consumption","A pure UI designer","The model's end user only","An external auditor"],a:[0],e:"CPMAI suggests an 'agile data owner' who understands the data life cycle."},
{q:"A manager proposes adding AI to a simple monthly sales report that basic statistics already handle well. Best response?",o:["Add AI to stay competitive","Use AI only where it adds value; analytics may be sufficient here","Replace the report with a chatbot","Always use deep learning for reports"],a:[1],e:"A myth is that AI is always needed; analytics and statistics can be enough."},
{q:"Which statement about data projects versus application projects is TRUE?",o:["You can fully specify and control the data","Data quality and quantity determine outcomes","Task estimates are usually easier","Results are highly consistent"],a:[1],e:"In data projects the data drives outcomes and is hard to control or estimate."},
{q:"A skin-spot app takes photos, detects irregularities, and lets users ask questions. Which pattern combination is used?",o:["Recognition, Patterns & Anomalies, Conversational","Goal-Driven, Autonomous, Hyper-Personalization","Predictive Analytics only","Autonomous and Goal-Driven"],a:[0],e:"Image identification (Recognition), irregularity detection (Patterns & Anomalies) and Q&A (Conversational)."},
{q:"A stakeholder believes the company can simply buy a general-purpose AI system to solve any problem. What is the right correction?",o:["True — general AI is widely available","Current AI is narrow and must be built or adapted with data specific to your goals","Only robots can be bought off the shelf","AGI is available but expensive"],a:[1],e:"No general-purpose AI exists; systems are tailored and data-driven."},
{q:"Which of these is a RATIONAL concern rather than an emotional fear?",o:["AI will take over the world","Black-box models make decisions no one can explain","Robots will replace everyone tomorrow","AI is conscious"],a:[1],e:"Lack of transparency is an objective concern that can be addressed with specific solutions."},
{q:"Which factor is NOT one of the drivers of AI's recent growth?",o:["Huge data availability","Cheap, scalable compute","Rapid progress in algorithms","Elimination of the need for data"],a:[3],e:"Growth comes from more data, better tooling, compute, algorithms and investment — data remains essential."},
{q:"In CPMAI, if serious data quality problems are found during Model Development, what should the team do?",o:["Continue and fix it after deployment","Loop back to an earlier phase such as Data Understanding or Data Preparation","Cancel the project","Switch to waterfall"],a:[1],e:"CPMAI is iterative; you go back to earlier phases to fix root causes."},
{q:"Which TWO items belong to Phase V, Model Evaluation? (Choose two.)",o:["Model validation and testing","Defining KPIs","Retraining until the target accuracy is reached","Data ingestion"],a:[0,2],m:true,e:"Phase V validates, tests, checks performance and retrains as needed."},
{q:"Generative AI creating synthetic data is especially useful when:",o:["Real data cannot be used for privacy, IP or security reasons","You need to avoid all model training","Data is already perfectly labelled","The project is purely rule-based"],a:[0],e:"Synthetic data helps when real data cannot be used."},
{q:"Which statement about AI, ML and deep learning is correct?",o:["They are synonyms","ML is a form of AI; deep learning is an ML approach using neural networks","Deep learning contains AI","AI is a subset of ML"],a:[1],e:"AI is the umbrella; ML is a subset; deep learning is an ML approach."}
]
});
