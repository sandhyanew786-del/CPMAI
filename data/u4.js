UNITS.push({
id:"u4", num:4, title:"Iterating Development and Delivery of AI Projects", phase:"Phase IV – Model Development",
domain:"Manage AI Model Development and Evaluation",
intro:"Choose algorithms and training approaches, accelerate with AutoML, transfer learning, foundation models and MLaaS, validate generalisation (bias vs variance, hyperparameters, cross-validation), and build GenAI systems with prompting, RAG and fine-tuning.",
lessons:[
{t:"Machine learning basics",p:[
"ML = a machine learning from data and improving with experience, then applying that learning to unseen data to make predictions.",
"Algorithm vs model: the ALGORITHM is the method (steps for processing data); the MODEL is the trained output — a function that takes input and predicts. Same algorithm + different data = different model.",
"Supervised learning uses labelled data: CLASSIFICATION (which category — spam/not spam, binary or multiclass) and REGRESSION (predict a value — house price).",
"Unsupervised learning finds patterns in unlabelled data, mainly CLUSTERING (K-means, Gaussian mixtures) — e.g. discovering customer segments.",
"Reinforcement learning learns by trial and error with rewards.",
"Neural networks are one approach usable for many problems; DEEP LEARNING uses many hidden layers for complex problems. ML can be done without deep learning.",
"No single best algorithm: decision trees, KNN, SVMs, Bayesian classifiers, neural nets each suit different data and problems — evaluate options against your needs."
]},
{t:"Foundation models, transformers, GenAI and agents",p:[
"Foundation models are large general models; do due diligence on providers before integrating.",
"TRANSFORMER: a deep learning architecture with encoder/decoder and an ATTENTION mechanism that weights the important parts of a sequence — basis of LLMs, translation, summarisation and generation.",
"Generative AI creates new data resembling learned patterns (text, images, image editing).",
"AI AGENT: software that uses AI to perform tasks autonomously. Agentic AI systems chain agents. Operationalising them needs orchestration platforms, agent life cycle management and sophisticated monitoring for emergent behaviour.",
"Autonomous agents bring new risks: unintended consequences, decision transparency, and accountability for autonomous actions."
]},
{t:"What model development involves",p:[
"Core activities: model training and iteration, algorithm selection and configuration, data interaction (code to feed data in and out), and ensembles.",
"Model development is mostly about data and training, less about coding — optimise for data manipulation, training and evaluation.",
"ENSEMBLE methods combine several models for better performance than any one alone.",
"Key questions: which algorithm(s)? what technology/compute for training? what accuracy is required (80% vs 99% changes the approach)?",
"Complex models (deep learning) need lots of data, compute and time; simpler models (decision trees, SVMs, Bayesian classifiers) train faster with less data — good when resources are limited."
]},
{t:"Accelerating development",p:[
"Decide how to use foundation models and GenAI: out of the box for this iteration? Was this decided in Phase I/II — if not, revisit Phase II data needs? Chain models with tools such as LangChain?",
"AutoML automates algorithm selection, feature work and hyperparameter tuning to speed development.",
"Hardware: CPUs are general purpose; GPUs and TPUs greatly accelerate training. Cloud offers scale but brings cost, complexity, security and data-transfer considerations.",
"FEDERATED LEARNING trains across many devices or servers without sharing local data — helps with privacy, governance, security and data-sharing constraints.",
"TRANSFER LEARNING extends a pretrained model (same kind of inputs) with new layers for new outputs — less data, compute and skill required.",
"MLaaS from major clouds offers pay-per-use models (text analysis, transcription). Trade-offs: cost at scale, data privacy, security, and fit to your problem."
]},
{t:"Validation and generalisation",p:[
"Validation spots over/underfitting and tunes the model. A validation set is held aside or created with cross-validation; a test (holdout) set — often ~20% — checks performance on unseen data.",
"BIAS: how far predictions are from the target — wrong assumptions (darts consistently off target). High bias → UNDERFITTING: poor even on training data.",
"VARIANCE: sensitivity to fluctuations in training data (darts scattered). High variance → OVERFITTING: great on training data, poor on new data.",
"Goal: balance the bias–variance trade-off so the model generalises.",
"HYPERPARAMETERS are user-defined settings that shape learning: learning rate, epochs, number of layers/nodes, decision-tree branches, ensemble configuration. They affect bias, variance, accuracy and precision.",
"K-fold cross-validation splits data into K folds, training and validating K times; nested cross-validation tunes hyperparameters in an inner loop and estimates performance in an outer loop.",
"Other overfitting controls: early stopping, regularisation."
]},
{t:"Building GenAI systems",p:[
"With LLMs much of the work is the scaffolding: prompt engineering, handling responses, orchestrating inputs/outputs (e.g. LangChain).",
"CONTEXT WINDOW: how much input (measured in TOKENS, word-parts) an LLM can process at once. Larger windows allow whole documents, more examples and longer conversations.",
"Prompt engineering can achieve results that once required costly fine-tuning. Be specific and clear; avoid jargon and ambiguity.",
"Prompt patterns: direct asking (Role-Task-Format, CREATE), chain-of-thought (step-by-step reasoning for complex problems), few-shot (2–3 input/output examples first), persona/role ('act as…'), template/format specification, constraint-based (word count, tone, includes/excludes)."
]},
{t:"RAG and fine-tuning",p:[
"LLMs are limited to their training data and don't know your proprietary or domain data.",
"RAG (Retrieval-Augmented Generation) grounds an LLM in your sources: retrieve relevant content → augment the prompt with it → generate the answer. Useful for policies, knowledge bases, citations. Can still err — use caution in critical applications.",
"Techniques like document chunking help; extra retrieval can add API cost and latency.",
"FINE-TUNING further trains an LLM on domain data (full or partial/parameter-efficient). Domain models such as finance-specific LLMs show the benefit. Choose based on need: prompting → RAG → fine-tuning in increasing cost and effort."
]},
{t:"Phase IV Go/No-Go",p:[
"Ready for Phase V when you have a model that meets Phase I business requirements using Phase II/III data, operates within all constraints, and you understand its capabilities and limitations.",
"Document choices — algorithm, training approach, why you did or didn't use AutoML, foundation models, fine-tuning — so you can iterate.",
"Example: a bank may only use explainable models for loan approval, so a black-box deep learning model fails — choose an interpretable algorithm instead.",
"Do not progress without answers (positive or negative) to key Phase IV questions."
]}
],
terms:[
["Algorithm vs model","The method vs the trained result produced by applying the method to data."],
["Overfitting","Low training error, high error on new data (high variance)."],
["Underfitting","High error even on training data (high bias)."],
["Hyperparameter","A user-set value that controls learning, e.g. learning rate, epochs, layers."],
["RAG","Retrieval-Augmented Generation: ground LLM answers in retrieved documents."],
["Federated learning","Training across devices/servers without moving local data."]
],
qs:[
{q:"What is the difference between an ML algorithm and an ML model?",o:["They are the same","The algorithm is the method; the model is the trained output produced from data","The model is the method; the algorithm is the output","Algorithms are only used in deep learning"],a:[1],e:"The model is what you get after training an algorithm on specific data."},
{q:"Predicting next month's sales revenue (a number) is which type of task?",o:["Classification","Regression","Clustering","Reinforcement learning"],a:[1],e:"Regression predicts continuous values."},
{q:"Grouping customers into segments without predefined labels is:",o:["Classification","Regression","Clustering","Transfer learning"],a:[2],e:"Clustering is unsupervised pattern discovery on unlabelled data."},
{q:"A model scores 99% on training data but 62% on new data. What is happening?",o:["Underfitting","Overfitting","Perfect generalisation","Data drift in production"],a:[1],e:"Strong training but weak unseen performance indicates overfitting (high variance)."},
{q:"A model performs poorly on both training and test data. This indicates:",o:["Overfitting / high variance","Underfitting / high bias","Good generalisation","Data leakage"],a:[1],e:"Poor training performance points to underfitting."},
{q:"Which of these are hyperparameters? (Choose two.)",o:["Learning rate","Number of epochs","Customer age column","The labelled outcome"],a:[0,1],m:true,e:"Hyperparameters are user-set controls such as learning rate and epochs."},
{q:"What does K-fold cross-validation do?",o:["Splits data into K folds and trains/validates K times, rotating the validation fold","Trains K separate products","Labels data K times","Deploys the model to K regions"],a:[0],e:"Each fold takes a turn as validation, giving a robust performance estimate."},
{q:"A hospital network cannot move patient data off-site but wants one shared model. Which technique helps?",o:["Federated learning","ETL","Few-shot prompting","Clustering"],a:[0],e:"Federated learning trains across locations without sharing local data."},
{q:"A small team with limited data wants an image classifier for factory parts. Fastest approach?",o:["Build a CNN from scratch","Transfer learning from a pretrained vision model","Reinforcement learning","Manual rules"],a:[1],e:"Transfer learning extends a pretrained model with less data and compute."},
{q:"Which hardware significantly accelerates deep learning training?",o:["CPUs only","GPUs and TPUs","Hard disks","Routers"],a:[1],e:"GPUs and TPUs speed up the parallel maths of training."},
{q:"What does AutoML primarily provide?",o:["Automatic data governance","Automation of model selection and tuning to speed development","Automatic deployment approval","Free compute"],a:[1],e:"AutoML automates key model development steps."},
{q:"Which is a trade-off of using a cloud MLaaS model? (Choose two.)",o:["Data privacy and security concerns","May not fit your specific problem","Requires training from scratch","Cannot be paid per use"],a:[0,1],m:true,e:"MLaaS saves effort but raises privacy, security, cost and fit questions."},
{q:"An HR chatbot must answer from the company's latest policy documents, which change monthly. Most suitable approach?",o:["Train a new LLM from scratch each month","Retrieval-Augmented Generation over the policy documents","Use a model with no external data","Clustering"],a:[1],e:"RAG grounds the LLM in current proprietary documents without retraining."},
{q:"The three RAG steps are:",o:["Train, test, deploy","Retrieve, augment, generate","Collect, label, split","Plan, do, check"],a:[1],e:"RAG retrieves relevant data, augments the prompt, then generates."},
{q:"A team gives the LLM three examples of a ticket and its category before asking it to categorise a new ticket. This is:",o:["Chain-of-thought","Few-shot prompting","Constraint-based prompting","Fine-tuning"],a:[1],e:"Few-shot prompting supplies a few input/output examples first."},
{q:"Asking an LLM to 'explain your reasoning step by step' for a complex calculation uses which pattern?",o:["Chain-of-thought","Persona","Template","Few-shot"],a:[0],e:"Chain-of-thought prompts reasoning steps for complex problems."},
{q:"What is a context window?",o:["The GUI for prompting","The amount of input (in tokens) an LLM can process at once","The training data period","A deployment environment"],a:[1],e:"Context window size limits how much text an LLM can consider at once."},
{q:"A regulator requires every loan decision to be explainable. The team built a deep learning model. What should happen at the Phase IV Go/No-Go?",o:["Go — accuracy is high","No-Go — choose an explainable model approach that meets the constraint","Go to Phase VI","Hide the model details"],a:[1],e:"The model must meet all identified constraints, including explainability."},
{q:"A model is a combination of a decision tree, a logistic regression and a neural net voting on the result. This is:",o:["Transfer learning","An ensemble","Clustering","Federated learning"],a:[1],e:"Ensembles combine models to improve performance."},
{q:"In a transformer model, what does the attention mechanism do?",o:["Stores training data","Determines which parts of the input sequence are most important","Encrypts the output","Removes bias"],a:[1],e:"Attention weights the important parts of a sequence."},
{q:"Which new risk categories do autonomous AI agents introduce? (Choose two.)",o:["Unintended consequences","Accountability for autonomous actions","Lower compute costs","Guaranteed explainability"],a:[0,1],m:true,e:"Agents raise unintended consequences, decision transparency and accountability concerns."},
{q:"Resources are limited and data is small. Which model type is usually most appropriate?",o:["Very deep neural network","Simpler model like a decision tree or Bayesian classifier","Large foundation model trained from scratch","Reinforcement learning simulator"],a:[1],e:"Simpler models need less data and compute and train faster."},
{q:"Which statement about model development in AI projects is correct?",o:["It is mostly about writing application code","It focuses on data and training more than on coding","Coding is the only important part","It happens before data preparation"],a:[1],e:"Model development is optimised for data manipulation, training and evaluation."},
{q:"What is a typical share of prepared data held out as a test set?",o:["1%","20%","70%","100%"],a:[1],e:"Around 20% is often held out as the test (holdout) set."},
{q:"Early stopping and regularisation are used to:",o:["Speed up labelling","Prevent overfitting","Increase bias deliberately to 100%","Avoid validation"],a:[1],e:"Both techniques help control overfitting."},
{q:"Specifying 'Respond in under 100 words, professional tone, no product names' is which prompting pattern?",o:["Constraint-based","Few-shot","Chain-of-thought","Persona"],a:[0],e:"Constraint-based prompting sets explicit limits on the output."},
{q:"A team didn't decide in Phase I or II whether to use a foundation model and now wants to. What should they consider?",o:["Nothing — just switch","Revisiting Phase II to adjust data requirements","Skipping evaluation","Cancelling the project"],a:[1],e:"Using a foundation model can change data needs, so revisit Phase II."},
{q:"Which approach adapts a general LLM to a specific domain by further training on domain data?",o:["Prompting only","RAG","Fine-tuning","Clustering"],a:[2],e:"Fine-tuning updates model weights with domain-specific data."},
{q:"Before moving to Phase V, which TWO conditions must be met? (Choose two.)",o:["The model meets Phase I business requirements within constraints","Choices and reasons are documented","The model is already in production","All data has been deleted"],a:[0,1],m:true,e:"You need a requirements-meeting model and documented choices before evaluation."},
{q:"Due diligence on a third-party foundation model provider is important because:",o:["It's optional","Provider risks (security, licensing, data use, reliability) become your risks","It speeds up training","It removes the need for testing"],a:[1],e:"Organisations should vet providers before integration to mitigate risk."}
]
});
