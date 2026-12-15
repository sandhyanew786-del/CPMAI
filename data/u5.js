UNITS.push({
id:"u5", num:5, title:"Testing and Evaluating AI Systems", phase:"Phase V – Model Evaluation",
domain:"Manage AI Model Development and Evaluation",
intro:"Check the model is accurate, reliable and serving the business: error analysis, iteration and retraining, data and model drift, business and technology KPIs, audit trails and DevSecOps, explainable and interpretable AI, and the Phase V Go/No-Go.",
lessons:[
{t:"Why model evaluation matters",p:[
"Three evaluation objectives: the model is properly tuned, it accomplishes the business goals, and it serves a specific business purpose — AI is never a checkbox exercise.",
"Key questions: Is the model doing what we set out to achieve? How accurate is it — and how often and how is it WRONG? What do those errors cost in this context?",
"Error impact depends on risk: false positives/negatives in a recommendation engine have minor impact; in an autonomous vehicle or medical system every error must be found and handled.",
"Check business KPIs, not just technical metrics. Evaluate external foundation/pretrained models and GenAI systems against your own requirements with objective measures.",
"Confidence-based routing: if model confidence falls below a threshold (e.g. 75%), hand off to a human."
]},
{t:"Model iteration and retraining",p:[
"Iteration is continuous, not one-off — models must adapt to real-world change.",
"Retraining = updating a deployed model with new data to maintain or improve performance.",
"How often? Driven by the rate of data change: stable domains (e.g. handwriting) need rare retraining; fast-changing ones (pricing, fraud) need frequent retraining.",
"Retraining triggers: data drift, model drift, continuous monitoring alerts, planned iteration cycles, and new foundation-model versions.",
"When a model falls short, iterate the RIGHT phase: e.g. low NLP accuracy → Phase IV tuning and Phase II more labelled data; latency at peak load → Phase VI infrastructure and Phase III query/caching; integration issues → Phase VI and V. A/B testing compares candidate model versions.",
"Before full production: approvals from business stakeholders (KPIs), technical, compliance/legal, and operations."
]},
{t:"Data drift and model drift",p:[
"DATA DRIFT (data/input decay): the characteristics of incoming data change over time — e.g. the online vs offline share of sales shifts.",
"MODEL DRIFT: degradation in model performance over time as the data distribution, usage or sources change (e.g. 95% accuracy sliding to 80%). Concept drift = the relationship between inputs and outcome changes.",
"Causes: changing data, new usage scenarios, new data sources.",
"Measure: track accuracy, precision, recall, F1 over time; compare distributions with histograms; use the Kolmogorov–Smirnov (KS) statistic to test whether new data comes from the same distribution as training data; monitor target/class balance (e.g. if training was 70/30, is production still 70/30?).",
"Respond: find the root cause (data drift, concept drift), retrain on fresh data, keep ongoing oversight."
]},
{t:"Classification metrics to know",p:[
"Accuracy = correct predictions ÷ all predictions. Misleading with imbalanced classes.",
"Precision = of the items flagged positive, how many really were positive (TP ÷ (TP+FP)). Prioritise when false positives are costly.",
"Recall (sensitivity) = of all real positives, how many were found (TP ÷ (TP+FN)). Prioritise when missing a positive is costly (disease, fraud).",
"F1 score = harmonic mean of precision and recall — balances the two.",
"A confusion matrix tabulates true/false positives and negatives."
]},
{t:"Business and technology KPIs",p:[
"Production is a milestone, not the finish line.",
"Business KPIs: cost savings, time savings, revenue/profit impact (top line and bottom line), compliance, improvement over the old method.",
"Technology KPIs: performance time (latency), cost and complexity, scalability under growing data and load, model size and resource use (especially at the edge), retraining/deployment speed.",
"Also ask: is the error rate acceptable? Is training/validation data representative of the real world? Do ongoing iteration costs stay below the benefits?",
"If ANY required KPI is unmet you cannot pass Phase V — go back to the phase that can fix the root cause."
]},
{t:"Monitoring, audit trails and DevSecOps",p:[
"Keep control through continuous testing and monitoring (drift), organisational standards, data quality and security, bias mitigation and OUTCOME monitoring (watch for unintended consequences and legal compliance).",
"An AI AUDIT TRAIL records every decision made within an AI system — giving control and visibility, surfacing issues and non-compliance, satisfying regulators, and establishing accountability.",
"AUDITABILITY: records of what data was used for a decision and its lineage. TRACEABILITY: how a specific result was arrived at — the path from data collection and training to the decision, including user inputs and interactions.",
"Store records securely and retain them for liability and compliance. Automate recordkeeping — manual logging doesn't scale.",
"DevSecOps integrates security into DevOps. Bring AI into continuous integration and feedback loops, apply the same security and compliance checks, and add automatic traceability."
]},
{t:"Explainable vs interpretable AI",p:[
"Systemic transparency helps manage the model but doesn't explain individual predictions.",
"EXPLAINABLE AI (XAI) makes a model's decision process understandable. If explainability is a core requirement, black-box algorithms (deep learning, some ensembles) may be poor choices — balance explainability against accuracy needs.",
"INTERPRETABLE AI is a step toward understanding when full explainability is not possible: document the training data and preprocessing, measure the model's sensitivity to different inputs, compare expected vs actual results to find problem areas.",
"Analogy: we used aspirin effectively long before we fully understood its mechanism — interpretability gives practical confidence about behaviour.",
"Verifiable explanations plus human-in-the-loop mechanisms underpin trustworthy AI."
]},
{t:"Phase V Go/No-Go",p:[
"Adequate responses need not be final but must be workable and well defined.",
"Check: generalisation/fit; accuracy, false positive and false negative rates within acceptable levels; GenAI outputs reliable and relevant with objective measures; foundation models working as expected; business and technology KPIs met.",
"Define what 'underperforming' means up front (e.g. more than three KPIs not met).",
"Plan for improvement and deployment: monitoring, retraining triggers, approvals.",
"If performance falls short, iterate back to Phase IV (tuning), III (data prep), II (more/better data) or even I (rethink the problem)."
]}
],
terms:[
["Data drift","Change in the characteristics of input data over time."],
["Model drift","Decline in model performance over time as conditions change."],
["KS statistic","Kolmogorov–Smirnov test of whether new data matches the training distribution."],
["Precision / Recall","Correctness of positive predictions / share of actual positives found."],
["Audit trail","A record of every decision an AI system makes, with data and lineage."],
["Traceability","Ability to reconstruct how a specific result was produced."]
],
qs:[
{q:"A model's accuracy drops from 95% to 80% over six months as customer behaviour changes. This is:",o:["Overfitting during training","Model drift","Data labelling error","Hyperparameter tuning"],a:[1],e:"Model drift is performance degradation over time as conditions change."},
{q:"The share of online vs in-store purchases in incoming data has shifted significantly since training. This is best described as:",o:["Data drift","Underfitting","Ensemble error","Context window overflow"],a:[0],e:"Data drift is change in the characteristics of input data."},
{q:"Which statistical test checks whether new data comes from the same distribution as the training data?",o:["Kolmogorov–Smirnov statistic","F1 score","Learning rate","Back-translation"],a:[0],e:"The KS statistic compares distributions to detect drift."},
{q:"A cancer screening model must miss as few real cases as possible. Which metric should be prioritised?",o:["Precision","Recall","Model size","Latency"],a:[1],e:"Recall measures how many actual positives are found; missing a case is costly."},
{q:"A spam filter flags many genuine customer emails as spam, angering clients. Which metric needs improving?",o:["Recall","Precision","Volume","Velocity"],a:[1],e:"Too many false positives means low precision."},
{q:"Which metric balances precision and recall?",o:["Accuracy","F1 score","KS statistic","Learning rate"],a:[1],e:"F1 is the harmonic mean of precision and recall."},
{q:"A fraud data set has 99% legitimate transactions. A model predicting 'legitimate' every time scores 99% accuracy. What's the lesson?",o:["The model is excellent","Accuracy can be misleading on imbalanced data; check precision/recall","Accuracy is the only metric needed","Increase the learning rate"],a:[1],e:"With class imbalance, accuracy hides failure to detect the minority class."},
{q:"A model meets every technical metric but does not reduce costs as planned. What should happen at Phase V?",o:["Deploy anyway","Do not pass Phase V; iterate to address the business KPI gap","Ignore business KPIs","Move to Phase VI and fix later"],a:[1],e:"Failing business KPIs means you cannot move past Phase V."},
{q:"Which TWO are technology KPIs? (Choose two.)",o:["Response time/latency","Scalability under load","Customer churn","Brand awareness"],a:[0,1],m:true,e:"Technology KPIs include performance time, cost/complexity and scalability."},
{q:"A chatbot is unsure of an answer (confidence 60%, threshold 75%). Best practice?",o:["Answer anyway","Route the conversation to a human agent","Shut down the chatbot","Retrain immediately"],a:[1],e:"Confidence-based routing escalates low-confidence cases to humans."},
{q:"What determines how often a model should be retrained?",o:["A fixed annual calendar for all models","Mainly the rate at which the underlying data changes","The size of the team","The vendor's release schedule only"],a:[1],e:"Faster-changing data needs more frequent iteration."},
{q:"What is an AI audit trail?",o:["A marketing report","A record of decisions made within an AI system, with data and lineage","A list of team members","The project schedule"],a:[1],e:"Audit trails record every AI decision for control and accountability."},
{q:"'How exactly was this specific loan denial produced?' is a question about:",o:["Auditability","Traceability","Velocity","Variety"],a:[1],e:"Traceability reconstructs how a particular result was reached."},
{q:"Which TWO practices make AI audit trails effective? (Choose two.)",o:["Automate recordkeeping","Store records securely and retain them for compliance","Log manually only when convenient","Delete user inputs immediately"],a:[0,1],m:true,e:"Automated, secure, retained records support accountability and compliance."},
{q:"Integrating AI into DevSecOps primarily means:",o:["Excluding AI from security checks","Including AI in continuous integration, feedback loops and the same security/compliance checks","Replacing DevOps with waterfall","Only scanning code once a year"],a:[1],e:"AI should be part of continuous integration and security processes."},
{q:"A deep learning model cannot fully explain its decisions. Which approach gives practical insight into its behaviour?",o:["Interpretable AI — documenting training data, testing input sensitivity, comparing expected vs actual results","Ignoring the issue","Doubling the model size","Removing validation"],a:[0],e:"Interpretability helps understand behaviour when full explainability isn't possible."},
{q:"If explainability is a core requirement, which algorithm family may be a poor choice?",o:["Decision trees","Linear regression","Deep learning neural networks","Rule-based models"],a:[2],e:"Deep learning is largely black-box."},
{q:"The chatbot has low NLP accuracy. Which phases should you iterate? (Choose two.)",o:["Phase IV — tune the model and hyperparameters","Phase II — expand labelled training data","Phase I — choose a new business","Phase VI only"],a:[0,1],m:true,e:"Accuracy issues point to model tuning and more/better data."},
{q:"The chatbot is accurate but slow at peak load. Where is the fix most likely?",o:["Phase VI infrastructure and Phase III data access/caching","Phase I business case","Labelling more data","Changing the AI pattern"],a:[0],e:"Latency under load is an operational and data-pipeline issue."},
{q:"To compare two fine-tuned model versions with real users, the team should use:",o:["A/B testing","Back-translation","K-means","CDC"],a:[0],e:"A/B testing compares versions on live traffic."},
{q:"Training data had a 70/30 class split; production data is now 50/50. What should monitoring flag?",o:["Nothing","A change in target distribution that may require retraining","Better model accuracy","A hardware fault"],a:[1],e:"Monitor target/class balance; shifts signal drift."},
{q:"A team is using a third-party foundation model. In Phase V, what should they do?",o:["Assume it works because it's popular","Test it rigorously against their own requirements with objective measures","Skip evaluation","Only test prompts subjectively"],a:[1],e:"External models must be evaluated against your requirements."},
{q:"Which outcome-monitoring goal is correct?",o:["Only monitor development, not outcomes","Guard against unintended consequences and ensure legal compliance","Only measure GPU usage","Stop monitoring after launch"],a:[1],e:"Monitoring outcomes is as important as monitoring development."},
{q:"Before full production, approvals are typically needed from which groups? (Choose two.)",o:["Business stakeholders/product owner on KPIs","Compliance/legal on regulatory requirements","Competitors","Random customers"],a:[0,1],m:true,e:"Business, technical, compliance and operations approvals are typical."},
{q:"The team defines 'underperforming' as more than three KPIs unmet. Why define this up front?",o:["It's a legal requirement","It gives an objective threshold for iterate/stop decisions","It reduces data needs","It speeds training"],a:[1],e:"Clear criteria make Go/No-Go decisions objective."},
{q:"Which statement about Phase V responses is correct?",o:["They must be final and perfect","They should be adequate and well defined, even if not final","They are optional","They only cover technical metrics"],a:[1],e:"Adequate, workable, well-defined answers are required."},
{q:"An autonomous vehicle vision model has rare false negatives on pedestrians. How should this be treated?",o:["Acceptable, like a recommender","Every such error must be identified and addressed due to high risk","Ignored if accuracy is high","Handled after deployment"],a:[1],e:"High-risk systems require every false positive/negative to be addressed."},
{q:"Which is the BEST description of concept drift?",o:["The model file gets corrupted","The relationship between inputs and the target changes","The team changes","Storage costs rise"],a:[1],e:"Concept drift is a change in the input–outcome relationship."},
{q:"What is the purpose of a histogram in drift monitoring?",o:["To show the project timeline","To compare the frequency distribution of features over time","To label images","To encrypt data"],a:[1],e:"Comparing histograms reveals changes in feature distributions."},
{q:"Ongoing iteration costs are growing beyond the benefits the model delivers. What does Phase V guidance suggest?",o:["Keep going regardless","Reassess — the ongoing cost of iteration should not outweigh benefits","Stop monitoring","Remove KPIs"],a:[1],e:"Continuous iteration must stay economically justified."}
]
});
