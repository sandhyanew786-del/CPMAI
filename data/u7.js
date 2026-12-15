UNITS.push({
id:"u7", num:7, title:"PMI Standard for AI in PPPM — Essentials", phase:"Supplement",
domain:"Support Responsible and Trustworthy AI Efforts",
intro:"A short revision of PMI's Standard for AI in Portfolio, Program, and Project Management (PPPM): eight principles, five performance domains, the AI life cycle and tailoring, and ethical and legal considerations. Use it to back up the CPMAI modules.",
lessons:[
{t:"The eight principles",p:[
"STRATEGIC VALUE — focus AI on value for the organisation and align it with strategy and business goals.",
"RISK — manage AI's distinctive risks, keeping a human-in-the-loop (HITL) to protect integrity, safety and success.",
"GOVERNANCE & COMPLIANCE — use suitable governance mechanisms and compliance practices to steer responsible AI use.",
"PEOPLE & CULTURE — people and a collaborative culture are prerequisites for successful AI adoption (skills, training, change management).",
"ETHICS & PROFESSIONAL RESPONSIBILITY — transparency, fairness and responsibility; align with moral and societal norms; create value while preventing harm.",
"STAKEHOLDER ENGAGEMENT — engage stakeholders proactively and continuously and align their expectations with strategy.",
"OPTIMIZATION & INNOVATION — keep improving AI practices across life cycles and adopt suitable emerging AI technologies.",
"DATA QUALITY — accurate, relevant, well-structured data is essential for reliable insights and outcomes."
]},
{t:"The five performance domains",p:[
"MANAGING STAKEHOLDER EXPECTATIONS ABOUT AI — understand stakeholder needs and concerns about AI, build consensus, communicate realistically. A typical cycle: identify stakeholders, understand personas, analyse, raise awareness, prioritise, engage, monitor and get feedback, then make joint decisions and adapt.",
"DEFINING THE SCOPE FOR AI — decide where AI adds value for as many stakeholders as possible; set clear boundaries, requirements and success criteria.",
"DESIGNING AI ARCHITECTURE WITH QUALITY AND RELIABILITY — design enterprise AI architecture and systems for quality, reliability, security and scalability; review existing architecture to support AI.",
"EXECUTING STRATEGIC AI GOALS — coordinate portfolio, program and project levels: align AI initiatives with business strategy, prioritise by potential AI impact, and allocate resources efficiently.",
"MANAGING AI RISKS AND UNCERTAINTIES — identify, assess and manage risks that AI brings, protect the organisation and stakeholders, and take advantage of opportunities."
]},
{t:"Ways of working and the AI life cycle",p:[
"Predictive, adaptive (agile) and hybrid ways of working can all be used; tailor the approach to the context.",
"Seven AI life cycle phases: Initiation & Planning → Data Collection & Preparation → Model Development → Deployment → Monitoring & Evaluation → Optimization & Iteration → End-of-Life & Decommissioning.",
"Decommissioning matters: retire models safely, deal with their data correctly, and move users to replacements.",
"The AI life cycle runs inside the portfolio (initiation, planning, execution, optimisation), program (definition, delivery, closure) and project life cycles, and must be connected to them."
]},
{t:"Tailoring",p:[
"Tailoring = adjusting processes, artefacts and governance to fit the organisation, the initiative and the risk level.",
"Choose an initial development approach, then tailor for the organisation (maturity, culture, regulation) and for the project (size, complexity, criticality, data availability).",
"Initiation & planning tailoring focuses on the business case and inception; data phases focus on data availability, quality and governance."
]},
{t:"AI across portfolio, program and project management",p:[
"Portfolio: AI can automate repetitive work, improve governance, decisions and compliance, and reduce risk through predictive insight and dynamic portfolio optimisation.",
"Program: AI supports coordinating benefits and components; it must be adopted responsibly to realise those benefits.",
"Project: manage AI-driven projects using the principles and domains, with a clear plan that ties AI to organisational objectives."
]},
{t:"Framework for using AI",p:[
"Build a business case for AI use; define the vision, how well the solution fits, and the use cases; improve how information flows; check cultural and organisational fit; choose suitable AI tools and approaches; manage risk.",
"Regulatory requirements are part of the business case and architecture decisions."
]},
{t:"Ethical and legal considerations",p:[
"Ethics: involve a diverse range of stakeholders to find and reduce ethical risks; promote inclusion, fairness and transparency.",
"Legal areas: laws and regulations, governance and policy, legal discovery (e-discovery of AI records), contracts, accountability and liability, audits and compliance, data management, intellectual property, and the accuracy of AI-assisted decisions.",
"Humans stay accountable for decisions supported by AI."
]}
],
terms:[
["PPPM","Portfolio, program, and project management."],
["HITL","Human-in-the-loop: a person reviews or controls AI outputs."],
["Performance domain","A group of related activities that are critical to delivering outcomes effectively."],
["Tailoring","Adapting the approach, processes and governance to the context."],
["Decommissioning","Safely retiring an AI model and handling its data and dependencies."]
],
qs:[
{q:"Which principle in the PMI AI standard emphasises keeping a human in the loop to protect integrity and safety?",o:["Strategic Value","Risk","Data Quality","Optimization & Innovation"],a:[1],e:"The Risk principle focuses on managing AI risks with a HITL approach."},
{q:"An AI initiative is technically impressive but unrelated to company goals. Which principle is violated?",o:["Strategic Value","Data Quality","People & Culture","Stakeholder Engagement"],a:[0],e:"Strategic Value requires alignment with strategy and business goals."},
{q:"A team neglects training and change management, and staff resist the AI tool. Which principle needs attention?",o:["People & Culture","Data Quality","Risk","Optimization"],a:[0],e:"People and a collaborative culture are prerequisites for success."},
{q:"How many principles and performance domains does the PMI AI standard define?",o:["5 principles, 8 domains","8 principles, 5 domains","7 principles, 6 domains","6 principles, 7 domains"],a:[1],e:"Eight principles and five performance domains."},
{q:"Which performance domain covers prioritising AI projects by potential impact and allocating resources across portfolio, program and project levels?",o:["Defining the Scope for AI","Executing Strategic AI Goals","Designing AI Architecture","Managing Stakeholder Expectations"],a:[1],e:"Executing Strategic AI Goals aligns initiatives with strategy and prioritises them."},
{q:"Reviewing enterprise architecture so AI systems are reliable, secure and scalable falls under:",o:["Designing AI Architecture With Quality and Reliability","Managing AI Risks and Uncertainties","Defining the Scope for AI","Stakeholder Engagement"],a:[0],e:"That domain addresses quality and reliability in AI architecture."},
{q:"Which phase of the AI life cycle appears in the standard but is often forgotten in projects?",o:["Model Development","End-of-Life & Decommissioning","Deployment","Data Preparation"],a:[1],e:"The standard includes End-of-Life & Decommissioning as a life cycle phase."},
{q:"Put these AI life cycle phases in order: Deployment, Initiation & Planning, Monitoring & Evaluation, Model Development.",o:["Initiation & Planning → Model Development → Deployment → Monitoring & Evaluation","Model Development → Initiation → Deployment → Monitoring","Deployment → Monitoring → Initiation → Development","Monitoring → Deployment → Development → Initiation"],a:[0],e:"Initiation → (Data) → Development → Deployment → Monitoring → Optimisation → Decommissioning."},
{q:"Stakeholders have wildly unrealistic expectations of an AI tool. Which domain addresses this?",o:["Managing Stakeholder Expectations About AI","Designing AI Architecture","Data Quality","Executing Strategic AI Goals"],a:[0],e:"This domain aligns stakeholder expectations with reality and value."},
{q:"Which TWO are steps in managing stakeholder expectations about AI? (Choose two.)",o:["Identify stakeholders and understand their personas","Monitor and collect feedback","Freeze scope permanently","Avoid communicating limitations"],a:[0,1],m:true,e:"The cycle includes identifying stakeholders, understanding personas, analysing, engaging, monitoring and adapting."},
{q:"What is tailoring in the context of the standard?",o:["Buying a custom model","Adapting processes, artefacts and governance to fit the organisation and initiative","Removing all governance","Using only waterfall"],a:[1],e:"Tailoring adjusts the approach to context, size, risk and maturity."},
{q:"Which ways of working does the standard recognise for AI initiatives?",o:["Only predictive","Only agile","Predictive, adaptive and hybrid","None — AI has its own"],a:[2],e:"Predictive, adaptive and hybrid approaches can all be tailored for AI."},
{q:"A portfolio office uses AI to rebalance investments as conditions change. Which benefit is this?",o:["Dynamic portfolio optimisation through predictive insight","Data labelling","Model scaffolding","Decommissioning"],a:[0],e:"AI can improve portfolio decisions and optimisation."},
{q:"Which principle insists that data is accurate, relevant and well structured?",o:["Data Quality","Strategic Value","Ethics","Risk"],a:[0],e:"Data Quality underpins reliable AI insights."},
{q:"Under legal considerations, AI-generated records may need to be produced in litigation. This relates to:",o:["Legal discovery requirements","Context windows","Hyperparameters","Edge deployment"],a:[0],e:"Legal discovery covers producing relevant records, including AI-related ones."},
{q:"Which TWO are legal areas the standard asks organisations to address? (Choose two.)",o:["Intellectual property","Accountability and liability","GPU benchmarks","Sprint velocity"],a:[0,1],m:true,e:"Legal areas include IP, accountability/liability, contracts, compliance, data management."},
{q:"The ethics principle in the standard stresses:",o:["Maximising automation at any cost","Transparency, fairness and responsibility aligned with societal norms","Avoiding stakeholders","Using the largest model available"],a:[1],e:"Ethics & Professional Responsibility centres on transparency, fairness and preventing harm."},
{q:"Which principle encourages continuous improvement and adoption of suitable emerging AI technologies?",o:["Optimization & Innovation","Risk","Governance","Data Quality"],a:[0],e:"Optimization & Innovation focuses on continuous enhancement."},
{q:"A program manager must ensure an AI component's benefits are realised across several related projects. Which context does this belong to?",o:["Program management and AI","Data labelling","Model scaffolding","Edge deployment"],a:[0],e:"Programs coordinate related components and benefits."},
{q:"Defining where AI adds value and setting clear boundaries and success criteria belongs to which domain?",o:["Defining the Scope for AI","Managing AI Risks","Executing Strategic AI Goals","Stakeholder Expectations"],a:[0],e:"Scope definition sets what AI will and won't do and how success is measured."},
{q:"Which statement about decommissioning an AI model is correct?",o:["Simply switch it off","Plan retirement: handle its data properly, manage dependencies, and transition users","Never decommission models","Decommissioning is only for hardware"],a:[1],e:"End-of-life needs planned data handling and transitions."},
{q:"Which domain deals with identifying, assessing and responding to AI-introduced threats and opportunities?",o:["Managing AI Risks and Uncertainties","Designing AI Architecture","Defining Scope","Stakeholder Expectations"],a:[0],e:"That domain covers AI risk identification, assessment and response."},
{q:"How does the Governance & Compliance principle help AI in PPPM?",o:["It removes the need for policies","It steers responsible AI use through governance mechanisms and compliance practices","It only covers budget approvals","It replaces risk management"],a:[1],e:"Governance mechanisms and compliance guide responsible AI use."},
{q:"An organisation in a heavily regulated industry adopts AI. How should tailoring respond?",o:["Use the lightest possible governance","Add more rigorous governance, documentation and compliance checks","Skip the business case","Avoid stakeholder engagement"],a:[1],e:"Tailoring for the organisation considers regulation and risk."},
{q:"Which statement about accountability is consistent with the standard?",o:["The AI is accountable for its decisions","Humans remain accountable for decisions supported by AI","Vendors are always liable","No one is accountable"],a:[1],e:"Human accountability is a consistent theme."},
{q:"Who should be involved in identifying ethical risks?",o:["Only the data scientists","A diverse range of stakeholders","Only legal","Only executives"],a:[1],e:"Diverse stakeholders help find and reduce ethical risks and promote inclusion."},
{q:"Which phase directly follows Monitoring & Evaluation in the AI life cycle?",o:["Optimization & Iteration","Initiation","Data Collection","Model Development"],a:[0],e:"Monitoring & Evaluation is followed by Optimization & Iteration, then End-of-Life."},
{q:"Which element of the framework for using AI checks whether the organisation is ready to adopt it?",o:["Cultural and organizational fit","Context window","Learning rate","Batch prediction"],a:[0],e:"Cultural and organisational fit assesses readiness."},
{q:"A PM wants to use AI to automate status reporting and risk forecasting in projects. Which principle should guide whether it's worth doing?",o:["Strategic Value","Optimization only","None","Data Quality only"],a:[0],e:"Start with the value delivered and alignment to goals."},
{q:"Which BEST describes how the AI life cycle relates to project life cycles?",o:["They are unrelated","The AI life cycle phases must be integrated into each phase of portfolio, program and project life cycles","The AI life cycle replaces them","Only portfolios use it"],a:[1],e:"The standard links AI life cycle phases to PPPM life cycles."}
]
});
