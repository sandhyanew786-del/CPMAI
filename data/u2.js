UNITS.push({
id:"u2", num:2, title:"Identifying Data Needs for AI Projects", phase:"Phase II – Data Understanding",
domain:"Identify Data Needs",
intro:"Take a data-first approach: understand big data challenges, the quantity and quality you need, data sources and types, ground truth, governance and stewardship, bias, the data life cycle — and when you are ready for Phase III.",
lessons:[
{t:"Data-first and big data",p:[
"Data fuels AI, so AI projects should borrow the methods, team mix and mindset of big data projects.",
"Big data has no size cut-off: data is 'big' when its size, complexity, format, quality or rate of change creates a challenge for traditional tools.",
"The four Vs: VOLUME (very large amounts, often spread across locations), VELOCITY (fast-changing or fast-moving data that must be processed quickly and accurately), VARIETY (many formats, sources and levels of structure), VERACITY (varying quality, accuracy, trustworthiness and consistency).",
"Lessons from big data: visualise data for humans; support many workloads and multi-tenancy; scale dynamically; secure data; build self-healing, fault-tolerant systems; control cost; be cloud-friendly; abstract away where data physically lives; use cloud and edge."
]},
{t:"Quantity and quality",p:[
"A top AI failure reason is poor data understanding: wrong data types, not identifying internal and external sources, misjudging how much is needed, and poor quality ('garbage in, garbage out').",
"Even a small error rate matters at scale — large public image data sets have contained mislabelled examples that degraded models.",
"Inaccurate data can make AI output dangerous, e.g. AI-generated foraging guides misidentifying poisonous mushrooms.",
"Phase II focuses on three things: DATA SOURCES (where it lives, can pretrained models help, training vs operational data, access), DATA DESCRIPTION (structured, unstructured or semistructured; recency; features), and DATA QUALITY (current quality and quantity, labelling, effort needed, who owns quality, ongoing monitoring)."
]},
{t:"Data collection and training data",p:[
"Collection activities: identify required training data and the attributes needed; identify sources early; plan how to aggregate data from multiple, inconsistent sources; plan the pipeline; identify labelling/annotation needs (vital for supervised learning); consider privacy, compliance, ethical sourcing and bias.",
"Training data = prepared, cleaned and (for supervised learning) labelled data used to train a model incrementally.",
"Structured data has a defined schema (tables). Unstructured data has no defined schema and varies widely (text, images, audio, video). Semistructured has some tags or organisation but no rigid schema (JSON, XML, email).",
"Much untapped value lies in unstructured data — e.g. analysing call recordings for sentiment, agent training needs and customer frustration points."
]},
{t:"How much data do you need?",p:[
"It depends on the use case, the accuracy/precision required, and the algorithm. Deep neural networks need much more data than simple models.",
"Pretrained models and transfer learning can sharply cut data needs — if the model represents data with the same characteristics.",
"Think big, start small, iterate often: smaller iterations reduce cleaning, preparation and training burden.",
"Ground truth data = real-world data gathered 'on the ground' (images, transactions, chat logs, documents). It reflects reality but is often incomplete and may need labels/metadata added."
]},
{t:"Data management",p:[
"Data management is collecting, organising, mining and storing data so it can be analysed for decisions; it brings visibility, reliability, security and scalability.",
"A data management plan covers project info, roles, budget, data sharing agreements, access controls and compliance, storage, quality, and retention.",
"A data sharing agreement is between those who manage the data and those who use it."
]},
{t:"Governance, stewardship and custodians",p:[
"Data GOVERNANCE: the processes, standards, roles and tools ensuring data is stored, managed, accurate, available, secure and controlled across its life cycle — the policy.",
"Data STEWARDSHIP: making sure governance policies are actually followed so data is accessible, trustworthy, usable and secure across collection, use, storage, archiving and deletion.",
"Data STEWARDS enforce usage and security policies. They manage data lineage (origin and transformations of each data point), data cataloguing (an inventory of enterprise data) and data monitoring (preventing misuse and fraud).",
"Data CUSTODIANS are responsible for safe storage, transfer and use of data — an administrative role. A custodian is NOT the data owner."
]},
{t:"Three meanings of 'bias'",p:[
"1. Bias as a weight-like adjustment term inside a neural network.",
"2. Bias vs variance: underfitting (high bias) vs overfitting (high variance).",
"3. Informational bias — skew in the data itself: e.g. sampling/selection bias (unrepresentative data), reporting bias (only some aspects recorded), recall bias (over- or under-weighting recent data), and others.",
"For trustworthy AI, bias must be measured, monitored and managed continuously."
]},
{t:"Data life cycle and quality management",p:[
"Life cycle questions: how is data generated, collected, stored, accessed (who may access), used (for what purposes), transferred, retained and disposed of? Regulated industries have stricter rules.",
"Data quality management improves and maintains data used for analysis and decisions; involve all departments and assign ownership."
]},
{t:"Analytics and data roles",p:[
"Analytics is the broad field of gaining insight from data. Descriptive (what happened), diagnostic (why), predictive (what will happen), prescriptive (what should we do).",
"Advanced analytics goes beyond describing the past to predicting and optimising. Data science enables predictive/projective analytics that give probabilities of future outcomes; data analytics focuses on analysing existing data for insights."
]},
{t:"Phase II Go/No-Go and when to loop back",p:[
"Move on only when you can say 'we have the data and know the problem': known data sources and locations, access and permissions, quantity, quality, format, the Vs, training-vs-operational differences, labelling/augmentation needs, and a collection/ingestion approach.",
"Do NOT progress with roadblocks: not knowing where data is, its quality, format, or how to access it (permissions, regulation, compliance).",
"Go back to Phase I if: the data doesn't align with business goals; the data doesn't exist or can't be accessed; you have the wrong type of data; too little data and no augmentation option; training data differs materially from operational data; a V (velocity, veracity, variety) is a blocker; or you realise you're building a PoC, not a pilot.",
"If the data is obtainable but needs work, proceed to Phase III and solve it there. If data prep is huge, split into smaller iterations."
]}
],
terms:[
["Volume / Velocity / Variety / Veracity","Size / speed of change / diversity of format / trustworthiness and quality of data."],
["Ground truth","Real-world data gathered from actual sources; reflects reality but is often incomplete."],
["Data governance","Policies, standards, roles and tools for managing data across its life cycle."],
["Data steward","Enforces data policies; owns lineage, cataloguing and monitoring."],
["Data custodian","Administers safe storage, transfer and use of data; not the owner."],
["Data lineage","Tracking each data point's origin, transformations and movements."]
],
qs:[
{q:"A team's sensor data arrives every millisecond from thousands of machines and must be processed in near real time. Which V is the main challenge?",o:["Volume","Velocity","Variety","Veracity"],a:[1],e:"Velocity is about fast-moving or fast-changing data and processing speed."},
{q:"Data from five acquired companies has inconsistent accuracy and trustworthiness. Which V does this describe?",o:["Volume","Velocity","Variety","Veracity"],a:[3],e:"Veracity is about differing quality, accuracy, trustworthiness and consistency."},
{q:"A project combines PDFs, call recordings, JSON logs and SQL tables. Which V is most relevant?",o:["Variety","Velocity","Volume","Value"],a:[0],e:"Variety covers many formats, sources and structure levels."},
{q:"What defines 'big data'?",o:["Any data over 1 TB","Data whose size, complexity, format or change rate creates a processing challenge","Only unstructured data","Data stored in the cloud"],a:[1],e:"There is no size cut-off; it is big when it challenges traditional processing."},
{q:"In Phase II, which three core aspects should you focus on?",o:["Data sources, data description, data quality","Model, metrics, monitoring","Budget, scope, schedule","Ethics, law, audit"],a:[0],e:"Phase II centres on where the data is, what it is like, and how good it is."},
{q:"A JSON file with nested tags but no fixed table schema is:",o:["Structured","Unstructured","Semistructured","Ground truth only"],a:[2],e:"JSON and XML are semistructured — some organisation but no rigid schema."},
{q:"What is ground truth data?",o:["Synthetic data generated by GenAI","Real-world data gathered from actual sources","Data only from test sets","Predictions from a model"],a:[1],e:"Ground truth is real-world 'on the ground' data, often incomplete and needing labels."},
{q:"Who enforces data usage and security policies and maintains data lineage and catalogues?",o:["Data custodian","Data steward","Data scientist","Model owner"],a:[1],e:"Data stewards enforce governance policies and manage lineage, cataloguing and monitoring."},
{q:"Which statement about the data custodian is correct?",o:["The custodian owns the data","The custodian handles safe storage, transfer and use, in an administrative role","The custodian writes governance policy","The custodian labels training data"],a:[1],e:"Custodians administer data but are not data owners."},
{q:"Data governance vs data stewardship — which is correct?",o:["They are identical","Governance sets the policies; stewardship makes sure they are followed","Stewardship sets policy; governance enforces it","Governance is only about security"],a:[1],e:"Governance defines the rules; stewardship ensures they are applied."},
{q:"A model is underfitting the data. In which sense is 'bias' being used?",o:["Informational bias","Bias–variance trade-off","Bias weight in a neuron","Recall bias"],a:[1],e:"High bias in the bias–variance sense means underfitting."},
{q:"A hiring data set only records data on candidates who were interviewed, skewing results. Which type of bias is this most like?",o:["Bias weight","Informational (selection/reporting) bias","Variance","Recall bias in neural nets"],a:[1],e:"Data that records only certain cases is an informational bias."},
{q:"Training data from a lab differs materially from the data the model will see in production. What should you do?",o:["Proceed to Phase III and hope","Iterate back to Phase I to rethink the business problem","Skip to deployment","Ignore it"],a:[1],e:"Material training/operational mismatch is a reason to revisit Business Understanding."},
{q:"The data exists and can be accessed but needs heavy cleaning. What is the right step?",o:["Return to Phase I","Proceed to Phase III and address it, possibly in smaller iterations","Cancel the project","Go to Phase VI"],a:[1],e:"Obtainable but messy data is solved in Data Preparation; split into smaller iterations if needed."},
{q:"Which TWO conditions are roadblocks that should stop progress from Phase II? (Choose two.)",o:["You don't know where the data is","You don't know how to obtain permission to access it","You have a well-defined ingestion approach","You know the data's format and quality"],a:[0,1],m:true,e:"Not knowing data location, quality, format or access (including permissions) blocks progress."},
{q:"Why is labelling especially important in Phase II planning?",o:["Unsupervised learning requires labels","Supervised learning requires labelled data, so labelling effort must be identified early","Labels are only used in production","Labelling is never needed for images"],a:[1],e:"Supervised learning needs labels; identify the need and approach early."},
{q:"Which factor MOST increases the amount of data an AI project needs?",o:["Using a pretrained model","Using a complex deep neural network","Using a simple decision tree","Narrowing the scope"],a:[1],e:"Deep networks with many layers typically need large amounts of data."},
{q:"How can a team reduce its data requirements? (Choose two.)",o:["Use a pretrained model that matches the data characteristics","Start with a smaller scope and iterate","Choose the most complex architecture","Collect every possible data source first"],a:[0,1],m:true,e:"Pretrained/transfer learning and smaller iterations both cut data needs."},
{q:"A call centre wants insight into why customers get frustrated. What is the most valuable data source to unlock with AI?",o:["Structured billing tables only","Unstructured voice call recordings","System logs only","Network traffic"],a:[1],e:"AI can extract sentiment and frustration points from unstructured call audio."},
{q:"Which document defines the agreement between those managing data and those using it?",o:["Data sharing agreement","Model card","Sprint backlog","Risk register"],a:[0],e:"A data sharing agreement governs data use between managers and users."},
{q:"Which BEST describes data lineage?",o:["The number of rows in a data set","Tracking each data point's origin, transformations and movement","Who pays for storage","The model's version history"],a:[1],e:"Lineage traces data through the pipeline from origin onwards."},
{q:"During Phase II you discover you need customer emails, but none exist and none can be generated. What should happen?",o:["Proceed to model development","Rethink the project scope in Phase I","Start labelling","Use any available data instead"],a:[1],e:"If required data doesn't exist or can't be accessed, revisit the business problem."},
{q:"Which analytics type answers 'what will happen'?",o:["Descriptive","Diagnostic","Predictive","Prescriptive"],a:[2],e:"Predictive analytics estimates likely future outcomes."},
{q:"Which analytics type recommends what action to take?",o:["Descriptive","Diagnostic","Predictive","Prescriptive"],a:[3],e:"Prescriptive analytics suggests the best course of action."},
{q:"A project manager realises mid-Phase II that the effort is only proving the team can build a demo, not solving a real problem. Best action?",o:["Continue as a PoC","Go back and redefine it as a true pilot","Move to Phase VI","Cancel all AI work"],a:[1],e:"If you're doing a PoC instead of a pilot, go back and redefine the project."},
{q:"Which is a key data life cycle question about data disposal?",o:["How fast is the GPU?","Do we have a plan for removing data that is no longer needed or allowed?","Which pattern is used?","What is the KPI?"],a:[1],e:"The life cycle includes retention and disposal, especially in regulated industries."},
{q:"Which statement about the data life cycle is TRUE?",o:["Only collection matters","Access controls should ensure only authorised people can access data","Disposal is never required","Data usage purposes need not be defined"],a:[1],e:"Access control and defined usage purposes are part of managing the life cycle."},
{q:"An HR GenAI policy tool will use internal documents across 15 countries. Which TWO Phase II considerations are most important? (Choose two.)",o:["Confidentiality of internal policy data","Translation/localisation and metadata (country, language)","Choosing the GPU brand","Building a reinforcement learning simulator"],a:[0,1],m:true,e:"Sensitive data protection and data description/enhancement needs (metadata, localisation) are key."},
{q:"What does 'think big, start small, iterate often' help with in Phase II?",o:["Avoiding the need for data","Managing large data challenges like cleaning, access and long training times","Skipping governance","Removing the need for pilots"],a:[1],e:"Smaller iterations reduce data burdens and risk."},
{q:"You can confidently say, 'We have the data and know the problem.' What next?",o:["Return to Phase I","Move to Phase III, Data Preparation","Move directly to Phase VI","Restart Phase II"],a:[1],e:"That is the signal to proceed to Data Preparation."}
]
});
