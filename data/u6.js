UNITS.push({
id:"u6", num:6, title:"Operationalizing AI", phase:"Phase VI – Model Operationalization",
domain:"Operationalize AI Solution",
intro:"Put the model to work: the four AI environments, ways to serve predictions, where to deploy, GenAI in production, model and data life cycle management, MLOps, model governance and monitoring, safety, security and regulation — then plan the next iteration.",
lessons:[
{t:"Moving models into operation",p:[
"Operationalisation = putting ML models into real-world environments. ML models have two phases: TRAINING and INFERENCE (making predictions on real data). Inference usually needs less compute than training.",
"Deployment means placing the model where it can make inferences on real data, with inference pipelines feeding it properly prepared data.",
"Nine key Phase VI questions: how will you operationalise (method)? where? how will updated versions be deployed and monitored? what scaffolding guidance will developers get? how will GenAI go to production? what model life cycle management approach? how does it fit DevOps/DevSecOps and MLOps? how will you monitor usage, abuse, performance and drift? how will you manage the data life cycle, security, safety and governance/compliance?"
]},
{t:"The four AI environments",p:[
"1. MODEL DEVELOPMENT & TRAINING — where data scientists and ML engineers build and train models; the data science NOTEBOOK is its IDE.",
"2. BIG DATA / DATA ENGINEERING — collection, aggregation, preparation, cleansing, labelling, security, privacy and data management. Not the same as the model environment; ~80% of the work.",
"3. MODEL SCAFFOLDING — the code, interfaces and APIs built around a model so applications can use it, using traditional app-dev tools (like scaffolding around a building).",
"4. MODEL OPERATIONALIZATION — the IT environment that ensures the model works in its destination: server, cloud or edge.",
"Data science ≠ data engineering; model development ≠ code scaffolding; operational environments differ — one platform rarely covers everything, especially in multi-cloud/hybrid setups."
]},
{t:"Ways to interact with models",p:[
"BATCH prediction: score large data sets offline when results aren't needed immediately and accuracy matters more than speed (loan scoring, application screening, maintenance forecasts).",
"MICROSERVICES: the model exposed as a scalable service (API) answering online requests from many clients.",
"REAL-TIME prediction: responses in milliseconds/seconds on high-speed, changing data (autonomous vehicles, fraud blocking).",
"STREAM LEARNING: the model continuously updates as streaming data arrives.",
"COLD PATH analytics trades speed for accuracy (reporting, long-term storage, analysis). HOT PATH analytics is for time-sensitive, real-time decisions."
]},
{t:"Where to operationalise",p:[
"ON PREMISES: infrastructure on your own network and hardware — control, possibly lower latency to internal data, but you own scaling and maintenance.",
"EDGE: endpoint hardware (cameras, phones, cars, IoT; boards like Jetson or Raspberry Pi; AI chips). Ideal where connectivity is unreliable or latency must be minimal; constrained by device resources.",
"CLOUD: scalable training and/or hosting. Challenges: training data must be in the cloud (moving it costs time and money), edge devices must reach a cloud-hosted model, ongoing cloud costs, security.",
"Mix and match — e.g. train in the cloud, run at the edge."
]},
{t:"GenAI in production",p:[
"GenAI is a means to an end; CPMAI focuses on building what you need around it — the scaffolding and orchestration.",
"Self-hosted models: more control over data, customisation, no provider moderation limits — but you carry infrastructure, cost and expertise.",
"API-hosted models: fast to start, no infrastructure — but data leaves your boundary, usage costs scale, providers may change or moderate the model.",
"Production risks: output quality must be monitored constantly; outputs must be moderated so they don't 'go rogue', especially customer-facing; hallucinations; ADVERSARIAL PROMPTS / prompt injection (inputs crafted to make the model misbehave or leak data); cost and resource growth."
]},
{t:"Model life cycle management",p:[
"AI life cycles are continuous — the world changes (COVID-19 broke many e-commerce and demand models overnight). Models must be updated with new data.",
"Track model artifacts: training/validation/test data, evaluation outputs, confusion matrices, hyperparameters, ensembles, every model version.",
"Manage processes and operationalisation, retraining pipelines, and control; think about integration with other systems and microservices, what could go wrong, scaling, and communication with model consumers.",
"Manage the data life cycle too: generation, collection, storage, access, use, transfer, archiving, deletion, and privacy/regulatory requirements."
]},
{t:"DevOps and MLOps",p:[
"DevOps combines development and IT operations to shorten and stabilise release cycles; it is iterative and complements agile.",
"MLOps manages the ML model life cycle — development, operationalisation, iteration and versioning. Two parts: DevOps for ML + model-specific operations.",
"MLOps tasks: create and package development assets, manage model versions, measure and manage model drift and data drift."
]},
{t:"Model governance and monitoring",p:[
"Model governance ensures responsible use and integrity: access control, authorisation and security; auditing and logging of model and data usage and iterations; version control (users on older versions, e.g. v7 while current is v10, must still be supported); model ownership.",
"Even if the model doesn't change, the world does — governance gives visibility into how and when changes occur and processes to manage them. It sits inside the broader trustworthy AI framework.",
"Decide which group owns governance of the model for this and future iterations and how it responds to issues.",
"Model monitoring confirms the model performs as expected: usage, abuse, performance, and drift."
]},
{t:"Safety, security and malicious AI",p:[
"Trustworthy operations: compliant (laws in every jurisdiction), safe, reliable and secure, and ethical.",
"Safe = does not endanger people. Reliable = operates as intended throughout its life cycle. Define acceptable operating boundaries up front, with a FALLBACK plan if the system goes outside them.",
"Malicious AI: deliberate use of AI for criminal, unethical or harmful purposes — e.g. probing for zero-day vulnerabilities, deepfakes (impersonating public figures, scamming family members).",
"ADVERSARIAL ATTACKS manipulate input data to deceive models (e.g. stickers that make a vision model misread a stop sign).",
"Securing models: access controls and continuous auditing of who/when/where/why/how much a model is used; secure APIs; protect models, training data, metadata, configurations and settings from tampering; backups to restore after accidental overwrites or deletions; vulnerability analysis; report significant changes."
]},
{t:"Regulation and privacy",p:[
"Regulation tends to follow observed misuse, but pressure for transparency and trust is growing worldwide; know the legal frameworks wherever you operate.",
"GDPR (EU): data protection and privacy law that applies if you store data in the EU or serve EU customers — effectively a global baseline. Includes rights such as having personal data erased.",
"PII = information that identifies a person (ID numbers, address, date of birth, biometrics). PHI = health-related PII.",
"Risk-based AI regulation (e.g. the EU AI Act) imposes stricter obligations on higher-risk uses such as hiring, credit and critical infrastructure, and bans some uses outright."
]},
{t:"Limits of AI and the next iteration",p:[
"Current AI is narrow, data-dependent, probabilistic and can fail outside its training conditions; keep humans accountable.",
"Phase VI Go/No-Go: model deployed where planned with scaffolding; monitoring, governance, security and life cycle management in place; KPIs being met in operation.",
"Then plan the NEXT ITERATION: what to improve, extend, or retrain — and loop back through the CPMAI phases (often starting again at Phase I for new scope)."
]}
],
terms:[
["Inference","Using a trained model to make predictions on new data."],
["Model scaffolding","Code, interfaces and APIs built around a model so applications can use it."],
["Hot vs cold path","Real-time, time-sensitive processing vs slower, accuracy-focused processing."],
["MLOps","Managing ML model life cycle: development, deployment, iteration, versioning, drift."],
["Adversarial attack","Manipulated inputs designed to fool a model."],
["PHI","Protected health information: health-related personally identifiable information."]
],
qs:[
{q:"What are the two phases an ML model goes through, as opposed to the app life cycle?",o:["Design and build","Training and inference","Test and deploy","Plan and execute"],a:[1],e:"ML models go through training and inference."},
{q:"A bank scores all overnight loan applications in one run each morning; accuracy matters more than speed. Which approach fits?",o:["Real-time prediction","Batch prediction","Stream learning","Edge inference"],a:[1],e:"Batch prediction suits large sets where immediate results aren't needed."},
{q:"An autonomous vehicle must react to obstacles within milliseconds. Which interaction mode is required?",o:["Batch","Real-time prediction","Cold path","Weekly retraining"],a:[1],e:"Real-time prediction handles high-speed, time-critical decisions."},
{q:"A model is exposed as a scalable API serving requests from many apps. This is:",o:["Batch prediction","A microservice","A data lake","A notebook"],a:[1],e:"Microservices expose models to many online clients at scale."},
{q:"Which environment is the data science notebook most associated with?",o:["Model development & training","Model operationalisation","Model scaffolding","Edge devices"],a:[0],e:"Notebooks are the IDE of the development and training environment."},
{q:"Developers without AI backgrounds need APIs and interfaces to integrate a model into a mobile app. Which environment covers this?",o:["Big data environment","Model scaffolding","Model training","Data labelling"],a:[1],e:"Scaffolding builds the code and interfaces around the model."},
{q:"A wildlife camera in a remote forest with no reliable internet must identify animals. Where should the model run?",o:["Cloud only","On the edge device","On premises in head office","Nowhere"],a:[1],e:"Edge deployment suits places without constant connectivity."},
{q:"Which TWO are challenges of training a model in the cloud when data is on premises? (Choose two.)",o:["Time and cost to move the training data","Ongoing cloud costs","Lack of GPUs in the cloud","Cloud can't scale"],a:[0,1],m:true,e:"Moving data and cloud costs are key considerations."},
{q:"Cold path analytics trades:",o:["Accuracy for speed","Speed for accuracy","Cost for latency","Security for speed"],a:[1],e:"The cold path favours accuracy over speed (reporting, storage)."},
{q:"A company wants full control of customer data and no provider moderation limits on its GenAI model. Which option fits?",o:["API-hosted model","Self-hosted model","Public chatbot website","No model"],a:[1],e:"Self-hosting gives control at the cost of infrastructure and expertise."},
{q:"A user types instructions into a support bot designed to make it reveal internal system details. This is:",o:["Data drift","An adversarial prompt / prompt injection","Batch prediction","Transfer learning"],a:[1],e:"Adversarial prompts try to manipulate GenAI into misbehaving."},
{q:"Which TWO are risks of GenAI in production? (Choose two.)",o:["Output quality needs constant monitoring","Outputs need moderation to avoid harmful content","Guaranteed factual accuracy","No ongoing costs"],a:[0,1],m:true,e:"Quality monitoring, moderation, hallucination and cost are production risks."},
{q:"The COVID-19 pandemic broke many demand-forecasting models overnight. What lesson does this illustrate?",o:["AI life cycles are continuous; models need ongoing updating","Models never need retraining","Only batch models fail","Edge is always better"],a:[0],e:"The world changes, so models must be managed through their whole life cycle."},
{q:"What does MLOps manage?",o:["Only data labelling","The ML model life cycle: development, deployment, iteration, versioning, drift","Only hardware","Marketing campaigns"],a:[1],e:"MLOps combines DevOps for ML with model-specific operations."},
{q:"A team is on model v10, but a partner system still depends on v7. Which governance element addresses this?",o:["Version control and model version usage","Data augmentation","Clustering","Prompt engineering"],a:[0],e:"Governance includes managing multiple model versions in use."},
{q:"Which TWO are core elements of model governance? (Choose two.)",o:["Access control and authorisation","Auditing and logging of model and data usage","Choosing UI colours","Increasing the learning rate"],a:[0,1],m:true,e:"Governance covers access, security, auditing, logging and versioning."},
{q:"Stickers placed on a stop sign cause a vision model to read it as a speed-limit sign. This is:",o:["Data drift","An adversarial attack","Concept drift","Underfitting"],a:[1],e:"Adversarial attacks manipulate inputs to deceive models."},
{q:"A deepfake voice of a CEO is used to instruct staff to transfer funds. This is an example of:",o:["Malicious AI","Hyper-personalisation","Transfer learning","Augmented intelligence"],a:[0],e:"Malicious AI is the deliberate harmful use of AI."},
{q:"What should be defined up front to make an AI system safe and reliable?",o:["Only the budget","Acceptable operating boundaries and a fallback plan if it goes outside them","The UI theme","The number of data scientists"],a:[1],e:"Define boundaries and fallback measures at the outset."},
{q:"Which measures help secure ML models? (Choose two.)",o:["Secure the APIs and model configurations","Keep backups to restore models after accidental deletion","Share model weights publicly by default","Disable logging"],a:[0,1],m:true,e:"Access control, secure APIs, protected metadata and backups secure models."},
{q:"A US company sells online to customers in France. Does GDPR apply?",o:["No, it's a US company","Yes — offering services to EU customers brings GDPR obligations","Only if it has an EU office","Only for employees"],a:[1],e:"GDPR applies when serving or storing data on people in the EU."},
{q:"A patient's diagnosis linked to their name is:",o:["Synthetic data","PHI","Public data","Metadata only"],a:[1],e:"PHI is health-related personally identifiable information."},
{q:"Which BEST describes the model operationalisation environment?",o:["Where models are trained in notebooks","The IT environment ensuring the model works at its destination (server, cloud, edge)","Where data is labelled","Where business cases are written"],a:[1],e:"It ensures the model runs effectively where it's deployed."},
{q:"Which statement about inference compute is generally true?",o:["Inference always needs more GPUs than training","Inference often needs less compute than training","Inference needs no data","Inference happens before training"],a:[1],e:"Inference typically requires less computational power than training."},
{q:"Which artifacts should be tracked in model life cycle management? (Choose two.)",o:["Training/validation/test data sets","Hyperparameter configurations and model versions","Team lunch preferences","Office floor plans"],a:[0,1],m:true,e:"Data sets, evaluations, hyperparameters and versions must be tracked."},
{q:"Who should be identified in Phase VI regarding model governance?",o:["The group responsible for governance and ownership of the model for this and future iterations","Only the original data scientist","The vendor's sales rep","No one — governance is automatic"],a:[0],e:"Assign ownership for governance now and in future iterations."},
{q:"A fraud model needs to block suspicious transactions instantly. Which analytics path applies?",o:["Cold path","Hot path","Archive path","Batch path"],a:[1],e:"Hot path analytics supports time-sensitive, real-time decisions."},
{q:"Monitoring in Phase VI should cover which aspects?",o:["Usage, abuse, performance and drift","Only uptime","Only cost","Only accuracy at launch"],a:[0],e:"Monitor for usage, abuse, performance and drift."},
{q:"After Phase VI is complete and KPIs are met, what comes next in CPMAI?",o:["The project is permanently finished","Plan the next iteration and loop back through the phases","Delete the model","Move to waterfall"],a:[1],e:"CPMAI is iterative; you plan and start the next iteration."},
{q:"Why can't one platform usually cover all AI environments?",o:["Platforms are illegal","Data engineering, model development, scaffolding and operations have different tools and needs, and deployments may be hybrid","All tools are identical","AI needs no tools"],a:[1],e:"Each environment has distinct needs; multi-cloud/hybrid adds complexity."}
]
});
