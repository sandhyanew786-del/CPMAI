UNITS.push({
id:"u3", num:3, title:"Managing Data Preparation Needs for AI Projects", phase:"Phase III – Data Preparation",
domain:"Identify Data Needs",
intro:"Build the pipelines that collect, ingest, clean, enhance, sample, split, transform, augment and label data — with trustworthy-AI controls — so the model has a focused, high-quality training set.",
lessons:[
{t:"Data preparation concepts",p:[
"Data cleaning (cleansing): make data usable — find and fix or remove errors, inconsistencies, duplicates, and irrelevant or bad records.",
"Anonymisation: remove information that can identify individuals (PII, sensitive data).",
"Normalisation: standardise values, especially when data comes from multiple sources.",
"Data augmentation: enhance data with labels or extra features. Data multiplication: create more examples when quantity is insufficient.",
"Data transformation: change data from one state to another — format, structure or metadata."
]},
{t:"Data engineering and pipelines",p:[
"Roughly 80% of an AI project is data engineering — teams who jump straight to training, tuning and deployment get burned.",
"Data engineering designs and builds systems to collect, store and process data so it flows reliably. Data science uses that data to build models.",
"Data feed: a way of receiving data from one or more sources. Data pipeline: interconnected steps of operations, transformations, integrations and aggregations from source to destination (ingestion, preparation, cleansing, transformation).",
"Moving data raises security, size, time-to-migrate, rate-of-change and format questions. Reasons to move: cloud processing, integration of sources, new storage (data lakes), consolidation, regulation.",
"Change Data Capture (CDC) moves only the inserts, updates and deletes since the last load — efficient for large, changing sources. Sometimes it is better to process data where it already lives.",
"Data movement challenges: cost, time, complexity, architecture impact, security and compliance."
]},
{t:"Collection and ingestion",p:[
"Collection = gathering raw data from original sources (databases, files, apps, sensors, logs, APIs). Ingestion = moving collected data into central systems (warehouse, lake, lakehouse, real-time store).",
"Ingestion is 'many-to-many': many sources to many destinations — plan strategically.",
"ETL (extract, transform, load) is the traditional warehouse approach. ELT (extract, load, transform) suits data lakes — load raw first, transform later.",
"Batch ingestion: periodic (daily/weekly) or triggered by an event (a new file arrives). Streaming/real-time ingestion handles continuously generated data.",
"Velocity drives the batch-vs-real-time decision; the four Vs shape pipeline design."
]},
{t:"Building preparation pipelines",p:[
"Pipeline tasks: collection, ingestion, merging sources, de-duplication, cleaning, filtering/selecting relevant data, feature engineering (enhancing data for the task), labelling.",
"Batch/on-demand pipelines run on a schedule or trigger and favour quality and accuracy (nightly processing, weekly reports). Real-time/streaming pipelines are the 'hot path' for immediate action (fraud detection, live analytics).",
"Build MULTIPLE pipelines: training, inference, and retraining/iteration. Define them abstractly (not tied to one product), robust, reusable, and tailored to the pattern and model.",
"Inference pipelines must prepare new real-world data the same way as training data, efficiently and in real time where needed. Even a great pretrained model fails if inference data is poor.",
"Keep the pipeline usable in the real-world pilot. Involve the right people (data engineers, SMEs, data owners)."
]},
{t:"Cleansing, enhancement and quality",p:[
"Cleansing removes errors and inconsistencies; enhancement enriches data with extra information or derived features (e.g. claim-to-policy value ratio, time-to-file).",
"Improve quality by: defining minimum acceptable quality thresholds, standardising formats and labels, resolving conflicts between sources, anonymising PII, sampling large sets representatively, and building a data-driven culture.",
"Maintain data quality across the whole life cycle — training AND inference."
]},
{t:"Sampling, pruning and splitting",p:[
"For very large sets, take a representative subsample for training.",
"Filtering/pruning removes irrelevant records and attributes. Benefits: focus (model learns from the right signals), efficiency (less bloat), simplicity (simpler algorithms can work well on clean, smaller sets). Extraneous attributes can teach the model the wrong thing.",
"Split into three sets: TRAINING (~70%; the model learns its parameters), VALIDATION (tunes hyperparameters such as learning rate or K in KNN; checks generalisation), and TEST (final evaluation on completely unseen data)."
]},
{t:"Transformation, augmentation and synthetic data",p:[
"When real data is limited, especially unstructured data, transformation creates more valid examples: e.g. rotating, flipping, cropping, scaling, recolouring or adding noise to images; synonym replacement or back-translation for text.",
"Check that transformations stay relevant — a flipped digit or upside-down road sign may not be realistic.",
"Synthetic data is artificially generated to train AI when real data is hard, expensive, risky or impossible to obtain (e.g. 3D simulations of retail stores, rare events).",
"Synthetic data risks: introducing bias, over/under-representing conditions, inaccuracy, noise and errors. It must align with ground truth."
]},
{t:"Data labelling",p:[
"Labelling adds human-generated annotations to raw data so supervised models learn by example (e.g. 'this region is a cat'; players labelled by team colour).",
"Bounding boxes and polygons mark the parts of an image that matter.",
"Labelling is AI's 'Achilles' heel' — slow and expensive at thousands to millions of records; budget time and cost.",
"Options: use existing labelled data sets, internal staff, crowdsourcing from users, contractor workforces, or specialist labelling firms (manage quality carefully).",
"Process: create a gold-standard set of high-quality examples in the right proportions; organise labels with a relevant taxonomy; keep a human in the loop to verify; train and test iteratively. ML can pre-label (e.g. propose bounding boxes) for humans to confirm."
]},
{t:"GenAI for data preparation",p:[
"GenAI can find and fix data issues, fill missing fields, generate structured or unstructured synthetic data, and accelerate labelling.",
"Caveats: not 100% accurate, may be irrelevant or biased; outputs must be validated against ground truth before use."
]},
{t:"Trustworthy AI in data preparation",p:[
"Key strategies: data quality and consistency, bias mitigation, privacy and security, transparency and explainability (documentation of transformations), continuous monitoring.",
"Data cannot simply be moved between teams, organisations or countries — check privacy laws in every jurisdiction involved.",
"Governance foundations: roles and responsibilities, compliance and security, and data life cycle management."
]},
{t:"Phase III readiness and Go/No-Go",p:[
"Ready to move to Phase IV when data is cleaned, enhanced, labelled as needed, split, and the pipelines (training and inference) are defined and repeatable.",
"Go back to Phase II if new data sources are needed or quality is far worse than assessed; go back to Phase I if data prep reveals the business problem cannot be supported.",
"If preparation is a mountain, break the project into smaller iterations."
]}
],
terms:[
["ETL vs ELT","Transform before loading (warehouses) vs load raw then transform (data lakes)."],
["CDC","Change Data Capture: move only the changes since last load."],
["Feature engineering","Creating or refining input features to improve model learning."],
["Train / validation / test","~70% to learn, a set to tune hyperparameters, a held-out set for final unseen evaluation."],
["Synthetic data","Artificially generated data used when real data is scarce, costly or sensitive."],
["Gold standard","A high-quality labelled reference set used to train and check labelling."]
],
qs:[
{q:"Roughly what share of an AI project is typically data engineering work?",o:["10%","30%","50%","80%"],a:[3],e:"CPMAI stresses that around 80% of an AI project is data engineering."},
{q:"A company loads raw clickstream data into a data lake first and transforms it later for different uses. Which approach is this?",o:["ETL","ELT","CDC","RPA"],a:[1],e:"ELT (extract, load, transform) suits data lakes."},
{q:"A nightly job copies only the rows that changed in the CRM since the last run. Which technique is this?",o:["Full refresh","Change Data Capture","Data augmentation","Back-translation"],a:[1],e:"CDC detects and moves only inserts, updates and deletes."},
{q:"A fraud model must score card transactions within milliseconds. Which pipeline type is needed?",o:["Weekly batch","Real-time/streaming","Manual upload","Quarterly ETL"],a:[1],e:"Real-time pipelines are the 'hot path' for immediate action like fraud detection."},
{q:"Which data set is used to tune hyperparameters such as the learning rate?",o:["Training","Validation","Test","Ground truth"],a:[1],e:"The validation set tunes hyperparameters and checks generalisation."},
{q:"Which data set gives the final, unbiased measure of performance on unseen data?",o:["Training","Validation","Test","Augmented"],a:[2],e:"The test set is held back for final evaluation on new data."},
{q:"About what proportion of data is usually allocated to training?",o:["10%","30%","70%","100%"],a:[2],e:"Training is the largest share, roughly 70%."},
{q:"A team has only 2,000 product images. Which TWO techniques could increase usable image data? (Choose two.)",o:["Rotating and flipping images","Generating realistic synthetic images","Deleting low-resolution images only","Switching to a deterministic system"],a:[0,1],m:true,e:"Image transformation and synthetic data both expand limited data sets."},
{q:"Why must augmentation transformations be checked for relevance?",o:["They are always invalid","Some transformations (e.g. upside-down road signs) create unrealistic examples","They delete data","They reduce volume"],a:[1],e:"Transformations should reflect conditions the model will actually see."},
{q:"What is the biggest risk of synthetic data?",o:["It is always too small","It may introduce bias or misrepresent real-world conditions","It can never be labelled","It cannot be stored"],a:[1],e:"Synthetic data must match ground truth without over- or under-representing conditions."},
{q:"Which statement about data labelling is TRUE?",o:["It is only needed for unsupervised learning","It is often the most time- and cost-intensive part of preparation","It can be skipped with supervised learning","Labels are added by the model only"],a:[1],e:"Labelling is AI's 'Achilles' heel' — budget for its time and cost."},
{q:"What is a 'gold standard' in labelling?",o:["The most expensive data set","A high-quality labelled reference set the system and labellers learn from","A vendor certification","The test set"],a:[1],e:"A gold standard of high-quality examples anchors labelling quality."},
{q:"Bounding boxes are used to:",o:["Encrypt data","Mark the location of objects of interest in images","Split data sets","Store data in a lake"],a:[1],e:"Bounding boxes/polygons show which part of an image matters."},
{q:"A team uses a pretrained model but feeds it blurry, inconsistently sized images in production. What principle is violated?",o:["Data quality must be maintained at inference as well as training","Pretrained models need no data","Inference data is never cleaned","Only training data matters"],a:[0],e:"Even good pretrained models fail if inference data is poor."},
{q:"Why build separate pipelines?",o:["One pipeline is always enough","Training, inference and retraining have different needs","Pipelines cannot be reused","Only to satisfy auditors"],a:[1],e:"CPMAI recommends multiple pipelines for training, inference and iteration."},
{q:"Pipelines should be defined:",o:["Tightly tied to one vendor product","Abstractly, robustly and reusably, tailored to the pattern and model","Only after deployment","Without documentation"],a:[1],e:"Abstract, reusable definitions let pipelines work across systems."},
{q:"A data set contains customer names and national ID numbers that aren't needed for the model. What should you do?",o:["Keep them for accuracy","Anonymise or remove the PII","Publish the data","Label them"],a:[1],e:"Anonymise PII and sensitive data during preparation."},
{q:"Which TWO are benefits of attribute pruning? (Choose two.)",o:["Model focuses on relevant signals","Reduced bloat and complexity","More irrelevant features","Guaranteed 100% accuracy"],a:[0,1],m:true,e:"Pruning improves focus, efficiency and simplicity."},
{q:"Data is moved from the EU office to a US cloud for training. What must be checked?",o:["Only the US laws","Privacy laws of all jurisdictions involved","Nothing — internal moves are exempt","Only GPU availability"],a:[1],e:"Cross-border movement requires attention to privacy laws in every country involved."},
{q:"Which is the BEST description of feature engineering?",o:["Buying more servers","Creating or refining input features to make data more useful for modelling","Writing user stories","Removing all features"],a:[1],e:"Feature engineering enhances data (e.g. derived ratios) for training."},
{q:"A GenAI tool is used to fill missing fields in a product catalogue. What caveat applies?",o:["GenAI is 100% accurate","Outputs must be validated because GenAI can be wrong or biased","It removes the need for governance","It works only on images"],a:[1],e:"GenAI data fixes save time but are not fully accurate; validate them."},
{q:"Text data for a chatbot is limited. Which augmentation methods suit text? (Choose two.)",o:["Synonym replacement","Back-translation","Image rotation","Colour jitter"],a:[0,1],m:true,e:"Synonym replacement and back-translation create paraphrased text examples."},
{q:"Labelling 2 million images in-house is not feasible. Which is a valid alternative?",o:["Skip labelling for supervised learning","Use a specialist labelling vendor or contractor workforce with quality controls","Use only the test set","Use unlabelled data with supervised learning"],a:[1],e:"Third-party labelling firms or contractors are options, managed carefully for quality."},
{q:"During Phase III the team finds the data needs a source it never identified. Where should it iterate back to?",o:["Phase II, Data Understanding","Phase VI","Phase V","No need to iterate"],a:[0],e:"New sources and quality surprises send you back to Data Understanding."},
{q:"Batch ingestion triggered when a new file lands in a folder is an example of:",o:["Periodic collection","Triggered collection","Streaming","CDC"],a:[1],e:"Batch collection can be scheduled or event-triggered."},
{q:"Why might processing data where it already lives be preferred to moving it?",o:["Moving data is always free","Movement brings cost, time, complexity and compliance risk","It improves labelling","It avoids the need for pipelines"],a:[1],e:"Data movement has cost, time, complexity, architecture and compliance challenges."},
{q:"Human-in-the-loop in labelling means:",o:["Removing humans entirely","Humans verify or correct labels, including ML-proposed ones","Customers label all data","Only the model labels"],a:[1],e:"Humans review labels to ensure quality, often after ML pre-labelling."},
{q:"Which is NOT a typical data preparation pipeline task?",o:["De-duplication","Merging sources","Feature engineering","Model operational monitoring dashboards"],a:[3],e:"Operational monitoring belongs to Phase VI; the rest are Phase III tasks."},
{q:"A team trained on cleaned data but plans no inference pipeline, assuming production data will 'just work'. What is the main risk?",o:["None","New real-world data won't be prepared the same way, degrading predictions","Labels will be lost","Training will be slower"],a:[1],e:"Inference pipelines must prepare live data consistently with training data."},
{q:"A taxonomy in labelling is used to:",o:["Store passwords","Organise labels into meaningful categories","Split data into training and test","Encrypt images"],a:[1],e:"A relevant taxonomy organises labels into categories or groups."}
]
});
