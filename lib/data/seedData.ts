import { LearningResource, SkillNode, DomainRole, AssessmentDefinition, LearnerProfile } from '../types';

export const SKILLS_DATA: SkillNode[] = [
  // Data & Programming Fundamentals
  {
    id: 'skill-excel',
    name: 'Excel & Spreadsheets',
    category: 'Data Fundamentals',
    description: 'Data manipulation, PivotTables, VLOOKUP/XLOOKUP, and structured formula modeling.',
    difficulty: 'beginner',
    prerequisites: [],
    related_skills: ['skill-sql', 'skill-data-cleaning'],
    importanceByRole: { 'Data Analyst': 0.85, 'Software Developer': 0.30, 'ML Engineer': 0.30, 'GenAI Engineer': 0.20 }
  },
  {
    id: 'skill-python',
    name: 'Python Programming',
    category: 'Programming',
    description: 'Core syntax, control flow, functions, OOP, and data structures in Python.',
    difficulty: 'beginner',
    prerequisites: [],
    related_skills: ['skill-pandas', 'skill-data-structures', 'skill-fastapi'],
    importanceByRole: { 'Data Analyst': 0.75, 'ML Engineer': 0.95, 'GenAI Engineer': 0.95, 'Software Developer': 0.85 }
  },
  {
    id: 'skill-sql',
    name: 'SQL & Relational Databases',
    category: 'Data Management',
    description: 'Relational database querying, SELECT statements, filtering, and table schema design.',
    difficulty: 'beginner',
    prerequisites: [],
    related_skills: ['skill-sql-joins', 'skill-sql-aggregations', 'skill-excel'],
    importanceByRole: { 'Data Analyst': 0.90, 'Software Developer': 0.80, 'ML Engineer': 0.70, 'GenAI Engineer': 0.60 }
  },
  {
    id: 'skill-sql-joins',
    name: 'SQL JOINs & Relationships',
    category: 'Data Management',
    description: 'INNER, LEFT, RIGHT, FULL OUTER JOINs, self-joins, and relational integrity.',
    difficulty: 'intermediate',
    prerequisites: ['skill-sql'],
    related_skills: ['skill-sql-subqueries', 'skill-sql-aggregations'],
    importanceByRole: { 'Data Analyst': 0.90, 'Software Developer': 0.80, 'ML Engineer': 0.65, 'GenAI Engineer': 0.50 }
  },
  {
    id: 'skill-sql-subqueries',
    name: 'SQL Subqueries & CTEs',
    category: 'Data Management',
    description: 'Correlated subqueries, Common Table Expressions (WITH clauses), and Window functions.',
    difficulty: 'intermediate',
    prerequisites: ['skill-sql-joins'],
    related_skills: ['skill-sql-aggregations', 'skill-data-analysis'],
    importanceByRole: { 'Data Analyst': 0.85, 'Software Developer': 0.75, 'ML Engineer': 0.60, 'GenAI Engineer': 0.50 }
  },
  {
    id: 'skill-sql-aggregations',
    name: 'SQL Aggregations & Grouping',
    category: 'Data Management',
    description: 'GROUP BY, HAVING, conditional aggregations (CASE WHEN), and summary statistics.',
    difficulty: 'beginner',
    prerequisites: ['skill-sql'],
    related_skills: ['skill-sql-joins', 'skill-data-analysis'],
    importanceByRole: { 'Data Analyst': 0.90, 'Software Developer': 0.70, 'ML Engineer': 0.60, 'GenAI Engineer': 0.40 }
  },
  {
    id: 'skill-pandas',
    name: 'Pandas & NumPy Data Wrangling',
    category: 'Data Analysis',
    description: 'Vectorized operations, dataframes, indexing, merging, and reshaping data in Python.',
    difficulty: 'intermediate',
    prerequisites: ['skill-python'],
    related_skills: ['skill-data-cleaning', 'skill-eda', 'skill-data-analysis'],
    importanceByRole: { 'Data Analyst': 0.85, 'ML Engineer': 0.90, 'GenAI Engineer': 0.75, 'Software Developer': 0.50 }
  },
  {
    id: 'skill-data-cleaning',
    name: 'Data Cleaning & Preprocessing',
    category: 'Data Analysis',
    description: 'Handling nulls, duplicates, data normalization, outlier detection, and type casting.',
    difficulty: 'beginner',
    prerequisites: ['skill-excel', 'skill-python'],
    related_skills: ['skill-pandas', 'skill-eda'],
    importanceByRole: { 'Data Analyst': 0.90, 'ML Engineer': 0.85, 'GenAI Engineer': 0.70, 'Software Developer': 0.40 }
  },
  {
    id: 'skill-statistics',
    name: 'Descriptive & Inferential Statistics',
    category: 'Mathematics',
    description: 'Distributions, central tendency, variance, hypothesis testing, confidence intervals, p-values.',
    difficulty: 'intermediate',
    prerequisites: [],
    related_skills: ['skill-probability', 'skill-ab-testing', 'skill-eda'],
    importanceByRole: { 'Data Analyst': 0.80, 'ML Engineer': 0.85, 'GenAI Engineer': 0.65, 'Software Developer': 0.40 }
  },
  {
    id: 'skill-probability',
    name: 'Probability & Distributions',
    category: 'Mathematics',
    description: 'Bayesian probability, random variables, normal/binomial/Poisson distributions.',
    difficulty: 'intermediate',
    prerequisites: ['skill-statistics'],
    related_skills: ['skill-machine-learning', 'skill-statistics'],
    importanceByRole: { 'Data Analyst': 0.70, 'ML Engineer': 0.85, 'GenAI Engineer': 0.70, 'Software Developer': 0.30 }
  },
  {
    id: 'skill-eda',
    name: 'Exploratory Data Analysis (EDA)',
    category: 'Data Analysis',
    description: 'Hypothesis generation, correlation analysis, multivariate exploration, and statistical summaries.',
    difficulty: 'intermediate',
    prerequisites: ['skill-pandas', 'skill-statistics'],
    related_skills: ['skill-visualization', 'skill-data-analysis'],
    importanceByRole: { 'Data Analyst': 0.85, 'ML Engineer': 0.85, 'GenAI Engineer': 0.60, 'Software Developer': 0.30 }
  },
  {
    id: 'skill-visualization',
    name: 'Data Visualization & Storytelling',
    category: 'Visualization',
    description: 'Matplotlib, Seaborn, Tableau/PowerBI visual charts, perceptual design, executive storytelling.',
    difficulty: 'beginner',
    prerequisites: ['skill-excel'],
    related_skills: ['skill-tableau', 'skill-dashboarding'],
    importanceByRole: { 'Data Analyst': 0.90, 'ML Engineer': 0.65, 'GenAI Engineer': 0.50, 'Software Developer': 0.40 }
  },
  {
    id: 'skill-tableau',
    name: 'Tableau & BI Dashboards',
    category: 'Visualization',
    description: 'Calculated fields, LOD expressions, interactive filters, dashboard layout, and publishing.',
    difficulty: 'intermediate',
    prerequisites: ['skill-visualization', 'skill-sql'],
    related_skills: ['skill-dashboarding', 'skill-business-analytics'],
    importanceByRole: { 'Data Analyst': 0.85, 'ML Engineer': 0.40, 'GenAI Engineer': 0.30, 'Software Developer': 0.30 }
  },
  {
    id: 'skill-ab-testing',
    name: 'A/B Testing & Experimentation',
    category: 'Analytics',
    description: 'Sample size determination, statistical power, randomized control trials, metrics lift analysis.',
    difficulty: 'advanced',
    prerequisites: ['skill-statistics', 'skill-sql-subqueries'],
    related_skills: ['skill-business-analytics', 'skill-eda'],
    importanceByRole: { 'Data Analyst': 0.75, 'ML Engineer': 0.70, 'GenAI Engineer': 0.50, 'Software Developer': 0.40 }
  },
  {
    id: 'skill-data-analysis',
    name: 'End-to-End Business Analytics',
    category: 'Analytics',
    description: 'Translating business questions into analytical queries, KPI trees, and strategic recommendations.',
    difficulty: 'advanced',
    prerequisites: ['skill-sql-subqueries', 'skill-tableau', 'skill-eda'],
    related_skills: ['skill-ab-testing'],
    importanceByRole: { 'Data Analyst': 0.95, 'ML Engineer': 0.60, 'GenAI Engineer': 0.50, 'Software Developer': 0.40 }
  },

  // Machine Learning Track
  {
    id: 'skill-linear-algebra',
    name: 'Linear Algebra & Matrix Operations',
    category: 'Mathematics',
    description: 'Vectors, matrix multiplications, eigenvalues, eigenvectors, SVD, and tensor transformations.',
    difficulty: 'intermediate',
    prerequisites: [],
    related_skills: ['skill-machine-learning', 'skill-deep-learning'],
    importanceByRole: { 'Data Analyst': 0.40, 'ML Engineer': 0.90, 'GenAI Engineer': 0.80, 'Software Developer': 0.30 }
  },
  {
    id: 'skill-machine-learning',
    name: 'Classical Machine Learning',
    category: 'Machine Learning',
    description: 'Supervised & unsupervised algorithms: Linear/Logistic Regression, Trees, Random Forests, XGBoost, Clustering.',
    difficulty: 'intermediate',
    prerequisites: ['skill-python', 'skill-pandas', 'skill-linear-algebra', 'skill-statistics'],
    related_skills: ['skill-feature-engineering', 'skill-model-evaluation', 'skill-deep-learning'],
    importanceByRole: { 'Data Analyst': 0.50, 'ML Engineer': 0.95, 'GenAI Engineer': 0.75, 'Software Developer': 0.40 }
  },
  {
    id: 'skill-feature-engineering',
    name: 'Feature Engineering & Selection',
    category: 'Machine Learning',
    description: 'Encoding categorical variables, scaling, feature extraction, imputation pipelines, and target transformations.',
    difficulty: 'intermediate',
    prerequisites: ['skill-machine-learning', 'skill-pandas'],
    related_skills: ['skill-model-evaluation'],
    importanceByRole: { 'Data Analyst': 0.60, 'ML Engineer': 0.90, 'GenAI Engineer': 0.70, 'Software Developer': 0.30 }
  },
  {
    id: 'skill-model-evaluation',
    name: 'ML Model Evaluation & Validation',
    category: 'Machine Learning',
    description: 'Cross-validation, ROC-AUC, Precision/Recall, F1-score, bias-variance tradeoff, and calibration.',
    difficulty: 'intermediate',
    prerequisites: ['skill-machine-learning'],
    related_skills: ['skill-deep-learning', 'skill-mlops'],
    importanceByRole: { 'Data Analyst': 0.50, 'ML Engineer': 0.90, 'GenAI Engineer': 0.75, 'Software Developer': 0.30 }
  },
  {
    id: 'skill-deep-learning',
    name: 'Deep Learning & Neural Networks',
    category: 'Deep Learning',
    description: 'Perceptrons, multi-layer feedforward networks, backpropagation, loss functions, optimizers (Adam), and PyTorch.',
    difficulty: 'advanced',
    prerequisites: ['skill-machine-learning', 'skill-linear-algebra'],
    related_skills: ['skill-attention', 'skill-transformers', 'skill-pytorch'],
    importanceByRole: { 'Data Analyst': 0.20, 'ML Engineer': 0.90, 'GenAI Engineer': 0.90, 'Software Developer': 0.30 }
  },
  {
    id: 'skill-pytorch',
    name: 'PyTorch Framework & Tensors',
    category: 'Deep Learning',
    description: 'Building custom nn.Module architectures, dataloaders, training loops, autograd, and GPU acceleration.',
    difficulty: 'advanced',
    prerequisites: ['skill-deep-learning'],
    related_skills: ['skill-transformers', 'skill-mlops'],
    importanceByRole: { 'Data Analyst': 0.10, 'ML Engineer': 0.90, 'GenAI Engineer': 0.85, 'Software Developer': 0.40 }
  },
  {
    id: 'skill-mlops',
    name: 'MLOps & Model Deployment',
    category: 'MLOps',
    description: 'Model registry (MLflow), Docker containerization, REST inference endpoints, monitoring drift, and CI/CD.',
    difficulty: 'advanced',
    prerequisites: ['skill-machine-learning', 'skill-fastapi', 'skill-docker'],
    related_skills: ['skill-fastapi', 'skill-docker'],
    importanceByRole: { 'Data Analyst': 0.20, 'ML Engineer': 0.90, 'GenAI Engineer': 0.80, 'Software Developer': 0.65 }
  },

  // Generative AI Track
  {
    id: 'skill-embeddings',
    name: 'Embeddings & Vector Spaces',
    category: 'Generative AI',
    description: 'Dense vector representations, text embeddings, cosine similarity, semantic search, and FAISS/ChromaDB.',
    difficulty: 'intermediate',
    prerequisites: ['skill-python', 'skill-linear-algebra'],
    related_skills: ['skill-rag', 'skill-transformers'],
    importanceByRole: { 'Data Analyst': 0.30, 'ML Engineer': 0.80, 'GenAI Engineer': 0.95, 'Software Developer': 0.60 }
  },
  {
    id: 'skill-attention',
    name: 'Attention Mechanisms & Seq2Seq',
    category: 'Generative AI',
    description: 'Scaled dot-product attention, multi-head attention, self-attention, and positional encodings.',
    difficulty: 'advanced',
    prerequisites: ['skill-deep-learning'],
    related_skills: ['skill-transformers', 'skill-nlp'],
    importanceByRole: { 'Data Analyst': 0.10, 'ML Engineer': 0.85, 'GenAI Engineer': 0.95, 'Software Developer': 0.20 }
  },
  {
    id: 'skill-transformers',
    name: 'Transformer Architectures',
    category: 'Generative AI',
    description: 'Encoder-only (BERT), Decoder-only (GPT/Gemini), causal masking, tokenization (BPE), and huggingface libraries.',
    difficulty: 'advanced',
    prerequisites: ['skill-attention', 'skill-pytorch'],
    related_skills: ['skill-nlp', 'skill-llms'],
    importanceByRole: { 'Data Analyst': 0.10, 'ML Engineer': 0.85, 'GenAI Engineer': 0.95, 'Software Developer': 0.30 }
  },
  {
    id: 'skill-nlp',
    name: 'Natural Language Processing (NLP)',
    category: 'Generative AI',
    description: 'Tokenization, sentiment analysis, NER, semantic parsing, classification, and text generation pipelines.',
    difficulty: 'intermediate',
    prerequisites: ['skill-python', 'skill-machine-learning'],
    related_skills: ['skill-transformers', 'skill-llms'],
    importanceByRole: { 'Data Analyst': 0.40, 'ML Engineer': 0.85, 'GenAI Engineer': 0.90, 'Software Developer': 0.40 }
  },
  {
    id: 'skill-llms',
    name: 'LLM Foundations & Prompt Engineering',
    category: 'Generative AI',
    description: 'Few-shot prompting, Chain-of-Thought, system instructions, structured output schemas, and temperature control.',
    difficulty: 'beginner',
    prerequisites: ['skill-python'],
    related_skills: ['skill-rag', 'skill-ai-agents'],
    importanceByRole: { 'Data Analyst': 0.50, 'ML Engineer': 0.80, 'GenAI Engineer': 0.95, 'Software Developer': 0.70 }
  },
  {
    id: 'skill-rag',
    name: 'Retrieval-Augmented Generation (RAG)',
    category: 'Generative AI',
    description: 'Chunking strategies, hybrid retrieval, vector indexing, reranking, contextual compression, and grounding.',
    difficulty: 'advanced',
    prerequisites: ['skill-embeddings', 'skill-llms'],
    related_skills: ['skill-ai-agents', 'skill-langchain'],
    importanceByRole: { 'Data Analyst': 0.30, 'ML Engineer': 0.80, 'GenAI Engineer': 0.95, 'Software Developer': 0.75 }
  },
  {
    id: 'skill-ai-agents',
    name: 'Autonomous AI Agents & Tool Calling',
    category: 'Generative AI',
    description: 'ReAct pattern, tool use/function calling, memory management, plan-and-solve execution, and multi-agent coordination.',
    difficulty: 'advanced',
    prerequisites: ['skill-rag', 'skill-llms', 'skill-fastapi'],
    related_skills: ['skill-langchain'],
    importanceByRole: { 'Data Analyst': 0.20, 'ML Engineer': 0.75, 'GenAI Engineer': 0.95, 'Software Developer': 0.80 }
  },
  {
    id: 'skill-langchain',
    name: 'LangChain & Orchestration Frameworks',
    category: 'Generative AI',
    description: 'LCEL syntax, memory chains, document loaders, vector store integrations, and streaming callbacks.',
    difficulty: 'intermediate',
    prerequisites: ['skill-python', 'skill-llms'],
    related_skills: ['skill-rag', 'skill-ai-agents'],
    importanceByRole: { 'Data Analyst': 0.20, 'ML Engineer': 0.70, 'GenAI Engineer': 0.90, 'Software Developer': 0.70 }
  },

  // Software Development Track
  {
    id: 'skill-git',
    name: 'Git & Version Control',
    category: 'Software Engineering',
    description: 'Branching strategies, merge conflicts, pull requests, rebase, and collaborative repository management.',
    difficulty: 'beginner',
    prerequisites: [],
    related_skills: ['skill-python', 'skill-data-structures'],
    importanceByRole: { 'Data Analyst': 0.60, 'ML Engineer': 0.85, 'GenAI Engineer': 0.85, 'Software Developer': 0.95 }
  },
  {
    id: 'skill-data-structures',
    name: 'Data Structures & Algorithms',
    category: 'Computer Science',
    description: 'Arrays, hash tables, linked lists, trees, graphs, sorting, searching, time/space complexity (Big-O).',
    difficulty: 'intermediate',
    prerequisites: ['skill-python'],
    related_skills: ['skill-fastapi', 'skill-software-design'],
    importanceByRole: { 'Data Analyst': 0.40, 'ML Engineer': 0.80, 'GenAI Engineer': 0.80, 'Software Developer': 0.95 }
  },
  {
    id: 'skill-fastapi',
    name: 'FastAPI & RESTful APIs',
    category: 'Backend Development',
    description: 'Pydantic schemas, dependency injection, async routes, status codes, OpenAPI docs, and middleware.',
    difficulty: 'intermediate',
    prerequisites: ['skill-python'],
    related_skills: ['skill-docker', 'skill-sql'],
    importanceByRole: { 'Data Analyst': 0.30, 'ML Engineer': 0.80, 'GenAI Engineer': 0.90, 'Software Developer': 0.90 }
  },
  {
    id: 'skill-docker',
    name: 'Docker & Containerization',
    category: 'DevOps',
    description: 'Dockerfiles, multi-stage builds, port mapping, environment isolation, docker-compose, and images.',
    difficulty: 'intermediate',
    prerequisites: ['skill-git'],
    related_skills: ['skill-fastapi', 'skill-mlops'],
    importanceByRole: { 'Data Analyst': 0.20, 'ML Engineer': 0.80, 'GenAI Engineer': 0.80, 'Software Developer': 0.85 }
  },
  {
    id: 'skill-software-design',
    name: 'System Design & Architecture',
    category: 'Software Engineering',
    description: 'Modular design patterns, caching, database indexing, rate limiting, load balancing, and async workers.',
    difficulty: 'advanced',
    prerequisites: ['skill-data-structures', 'skill-fastapi', 'skill-sql'],
    related_skills: ['skill-docker'],
    importanceByRole: { 'Data Analyst': 0.20, 'ML Engineer': 0.70, 'GenAI Engineer': 0.75, 'Software Developer': 0.95 }
  }
];

export const ROLE_TARGET_PROFILES: Record<DomainRole, Record<string, number>> = {
  'Data Analyst': {
    'skill-excel': 0.80,
    'skill-python': 0.70,
    'skill-sql': 0.85,
    'skill-sql-joins': 0.85,
    'skill-sql-subqueries': 0.75,
    'skill-sql-aggregations': 0.85,
    'skill-pandas': 0.80,
    'skill-data-cleaning': 0.85,
    'skill-statistics': 0.75,
    'skill-probability': 0.65,
    'skill-eda': 0.80,
    'skill-visualization': 0.85,
    'skill-tableau': 0.80,
    'skill-ab-testing': 0.70,
    'skill-data-analysis': 0.85
  },
  'ML Engineer': {
    'skill-python': 0.90,
    'skill-pandas': 0.85,
    'skill-linear-algebra': 0.85,
    'skill-statistics': 0.80,
    'skill-probability': 0.80,
    'skill-machine-learning': 0.90,
    'skill-feature-engineering': 0.85,
    'skill-model-evaluation': 0.85,
    'skill-deep-learning': 0.80,
    'skill-pytorch': 0.80,
    'skill-fastapi': 0.75,
    'skill-mlops': 0.80,
    'skill-docker': 0.75,
    'skill-git': 0.80
  },
  'GenAI Engineer': {
    'skill-python': 0.90,
    'skill-embeddings': 0.90,
    'skill-attention': 0.85,
    'skill-transformers': 0.90,
    'skill-llms': 0.95,
    'skill-rag': 0.90,
    'skill-ai-agents': 0.90,
    'skill-langchain': 0.85,
    'skill-fastapi': 0.80,
    'skill-pytorch': 0.75,
    'skill-docker': 0.75,
    'skill-git': 0.80
  },
  'Software Developer': {
    'skill-python': 0.85,
    'skill-git': 0.90,
    'skill-data-structures': 0.90,
    'skill-sql': 0.80,
    'skill-sql-joins': 0.80,
    'skill-fastapi': 0.85,
    'skill-docker': 0.80,
    'skill-software-design': 0.85
  }
};

export const LEARNING_RESOURCES: LearningResource[] = [
  // 1. Data Fundamentals & SQL
  {
    id: 'res-excel-mastery',
    title: 'Excel for Analytics: PivotTables & Formulas',
    type: 'course',
    description: 'Master spreadsheet modeling, advanced XLOOKUPs, data cleaning formulas, and interactive dashboard pivot tables.',
    domain: 'Data Analyst',
    skills: ['skill-excel', 'skill-data-cleaning'],
    prerequisites: [],
    difficulty: 'beginner',
    estimated_minutes: 180,
    learning_style: ['project-based', 'interactive'],
    tags: ['excel', 'spreadsheets', 'data-cleaning'],
    external_url: 'https://demo.skillroute.ai/resources/excel-analytics',
    rating: 4.8,
    isDemoResource: true,
    provider: 'SkillRoute Academy'
  },
  {
    id: 'res-python-foundations',
    title: 'Python for Data Analysis Crash Course',
    type: 'course',
    description: 'Hands-on introduction to Python syntax, functions, data manipulation with lists and dictionaries, and Jupyter notebooks.',
    domain: 'Data Analyst',
    skills: ['skill-python'],
    prerequisites: [],
    difficulty: 'beginner',
    estimated_minutes: 240,
    learning_style: ['project-based', 'interactive'],
    tags: ['python', 'programming', 'basics'],
    external_url: 'https://demo.skillroute.ai/resources/python-foundations',
    rating: 4.9,
    isDemoResource: true,
    provider: 'DataCamp Interactive Lab'
  },
  {
    id: 'res-sql-fundamentals',
    title: 'SQL Querying Fundamentals: Zero to Queries',
    type: 'course',
    description: 'Learn relational database schemas, SELECT, WHERE filtering, ORDER BY, and writing foundational SQL statements.',
    domain: 'Data Analyst',
    skills: ['skill-sql'],
    prerequisites: [],
    difficulty: 'beginner',
    estimated_minutes: 210,
    learning_style: ['interactive', 'project-based'],
    tags: ['sql', 'database', 'select'],
    external_url: 'https://demo.skillroute.ai/resources/sql-fundamentals',
    rating: 4.85,
    isDemoResource: true,
    provider: 'Mode SQL Tutorial'
  },
  {
    id: 'res-sql-joins-practice',
    title: 'SQL Multi-Table JOINs & Relationships Lab',
    type: 'practice',
    description: 'Interactive query challenges drilling INNER JOIN, LEFT JOIN, FULL OUTER JOIN, and self-joins on e-commerce schemas.',
    domain: 'Data Analyst',
    skills: ['skill-sql-joins'],
    prerequisites: ['skill-sql'],
    difficulty: 'intermediate',
    estimated_minutes: 120,
    learning_style: ['interactive', 'project-based'],
    tags: ['sql', 'joins', 'relationships', 'hands-on'],
    external_url: 'https://demo.skillroute.ai/resources/sql-joins-lab',
    rating: 4.9,
    isDemoResource: true,
    provider: 'LeetCode Database Lab'
  },
  {
    id: 'res-sql-subqueries-cte',
    title: 'Advanced SQL: Subqueries, CTEs & Window Functions',
    type: 'course',
    description: 'Deep dive into WITH clauses, correlated subqueries, PARTITION BY window functions, and multi-step analytical queries.',
    domain: 'Data Analyst',
    skills: ['skill-sql-subqueries'],
    prerequisites: ['skill-sql-joins'],
    difficulty: 'intermediate',
    estimated_minutes: 180,
    learning_style: ['interactive', 'project-based'],
    tags: ['sql', 'subqueries', 'cte', 'window-functions'],
    external_url: 'https://demo.skillroute.ai/resources/sql-subqueries-cte',
    rating: 4.88,
    isDemoResource: true,
    provider: 'StrataScratch Interactive'
  },
  {
    id: 'res-sql-aggregations-lab',
    title: 'SQL Aggregations, GROUP BY & CASE Statements',
    type: 'practice',
    description: 'Calculate metrics, customer cohort aggregations, conditional counting, and revenue sums with GROUP BY and HAVING.',
    domain: 'Data Analyst',
    skills: ['skill-sql-aggregations'],
    prerequisites: ['skill-sql'],
    difficulty: 'beginner',
    estimated_minutes: 90,
    learning_style: ['interactive'],
    tags: ['sql', 'group-by', 'aggregations'],
    external_url: 'https://demo.skillroute.ai/resources/sql-aggregations',
    rating: 4.75,
    isDemoResource: true,
    provider: 'SQLBolt Practice'
  },

  // Remedial Targeted Modules
  {
    id: 'res-remedial-sql-joins-drill',
    title: 'JOIN Mastery & Visual Venn Diagnostics (Remedial Lab)',
    type: 'practice',
    description: 'Targeted visual drills clarifying row-matching edge cases, Cartesian products, and NULL handling in LEFT JOINs.',
    domain: 'Data Analyst',
    skills: ['skill-sql-joins'],
    prerequisites: ['skill-sql'],
    difficulty: 'beginner',
    estimated_minutes: 75,
    learning_style: ['interactive', 'visual'],
    tags: ['remedial', 'joins', 'sql-repair'],
    external_url: 'https://demo.skillroute.ai/resources/remedial-joins',
    rating: 4.95,
    isDemoResource: true,
    provider: 'SkillRoute Adaptive Remedial'
  },
  {
    id: 'res-remedial-sql-subquery-drill',
    title: 'Subquery & CTE Deconstruction Workshop (Remedial Lab)',
    type: 'practice',
    description: 'Step-by-step modular breakdown of nested SELECT statements into readable CTEs with immediate sandbox validation.',
    domain: 'Data Analyst',
    skills: ['skill-sql-subqueries'],
    prerequisites: ['skill-sql-joins'],
    difficulty: 'intermediate',
    estimated_minutes: 80,
    learning_style: ['interactive', 'project-based'],
    tags: ['remedial', 'subqueries', 'sql-repair'],
    external_url: 'https://demo.skillroute.ai/resources/remedial-subqueries',
    rating: 4.92,
    isDemoResource: true,
    provider: 'SkillRoute Adaptive Remedial'
  },

  // Statistics & EDA
  {
    id: 'res-stats-fundamentals',
    title: 'Practical Statistics for Data Analysts',
    type: 'course',
    description: 'Intuitive statistics covering variance, normal distributions, z-scores, hypothesis testing, and avoiding common p-hacking pitfalls.',
    domain: 'Data Analyst',
    skills: ['skill-statistics'],
    prerequisites: [],
    difficulty: 'intermediate',
    estimated_minutes: 200,
    learning_style: ['visual', 'project-based'],
    tags: ['statistics', 'hypothesis-testing', 'distributions'],
    external_url: 'https://demo.skillroute.ai/resources/practical-statistics',
    rating: 4.82,
    isDemoResource: true,
    provider: 'StatQuest Academy'
  },
  {
    id: 'res-stats-practice-lab',
    title: 'Statistical Reasoning & Hypothesis Testing Lab',
    type: 'practice',
    description: 'Run t-tests, ANOVA, and Chi-Square tests in Python to validate marketing campaign differences and conversion rates.',
    domain: 'Data Analyst',
    skills: ['skill-statistics', 'skill-python'],
    prerequisites: ['skill-statistics', 'skill-python'],
    difficulty: 'intermediate',
    estimated_minutes: 110,
    learning_style: ['interactive', 'project-based'],
    tags: ['statistics', 'python', 'hypothesis-testing'],
    external_url: 'https://demo.skillroute.ai/resources/stats-reasoning-lab',
    rating: 4.79,
    isDemoResource: true,
    provider: 'Kaggle Learn'
  },
  {
    id: 'res-pandas-numpy-deepdive',
    title: 'Data Wrangling with Pandas & NumPy',
    type: 'course',
    description: 'Transform messy real-world datasets: pivot, unpivot, handle missing values, and group datasets efficiently.',
    domain: 'Data Analyst',
    skills: ['skill-pandas', 'skill-data-cleaning'],
    prerequisites: ['skill-python'],
    difficulty: 'intermediate',
    estimated_minutes: 220,
    learning_style: ['project-based', 'interactive'],
    tags: ['pandas', 'numpy', 'data-wrangling'],
    external_url: 'https://demo.skillroute.ai/resources/pandas-numpy-wrangling',
    rating: 4.87,
    isDemoResource: true,
    provider: 'Real Python'
  },
  {
    id: 'res-eda-airbnb-case',
    title: 'Exploratory Data Analysis: Airbnb Market Dynamics',
    type: 'project',
    description: 'Comprehensive exploratory analysis project uncovering price drivers, neighborhood trends, and seasonal spikes.',
    domain: 'Data Analyst',
    skills: ['skill-eda', 'skill-pandas', 'skill-visualization'],
    prerequisites: ['skill-pandas', 'skill-statistics'],
    difficulty: 'intermediate',
    estimated_minutes: 240,
    learning_style: ['project-based'],
    tags: ['eda', 'portfolio-project', 'seaborn'],
    external_url: 'https://demo.skillroute.ai/resources/eda-airbnb-project',
    rating: 4.94,
    isDemoResource: true,
    provider: 'SkillRoute Project Hub'
  },
  {
    id: 'res-tableau-storytelling',
    title: 'Tableau Desktop: Interactive Business Dashboards',
    type: 'course',
    description: 'Build executive KPI scorecards, dynamic parameters, drill-through actions, and publishing polished visual stories.',
    domain: 'Data Analyst',
    skills: ['skill-tableau', 'skill-visualization'],
    prerequisites: ['skill-visualization', 'skill-sql'],
    difficulty: 'intermediate',
    estimated_minutes: 200,
    learning_style: ['visual', 'project-based'],
    tags: ['tableau', 'bi', 'dashboards'],
    external_url: 'https://demo.skillroute.ai/resources/tableau-dashboards',
    rating: 4.83,
    isDemoResource: true,
    provider: 'Tableau Public Labs'
  },
  {
    id: 'res-ab-testing-framework',
    title: 'A/B Testing in Practice: Conversion Optimization',
    type: 'course',
    description: 'Design sample size calculators, guardrail metrics, run two-sample tests, and evaluate feature launches.',
    domain: 'Data Analyst',
    skills: ['skill-ab-testing', 'skill-statistics'],
    prerequisites: ['skill-statistics', 'skill-sql-subqueries'],
    difficulty: 'advanced',
    estimated_minutes: 160,
    learning_style: ['project-based', 'reading'],
    tags: ['ab-testing', 'experimentation', 'product-analytics'],
    external_url: 'https://demo.skillroute.ai/resources/ab-testing-practice',
    rating: 4.89,
    isDemoResource: true,
    provider: 'Reforge Case Studies'
  },
  {
    id: 'res-capstone-ecommerce-analytics',
    title: 'Capstone: End-to-End E-Commerce Revenue & Retention Pipeline',
    type: 'project',
    description: 'Ingest PostgreSQL transaction data, clean in Python, model customer lifetime value (LTV), and deliver a Tableau executive suite.',
    domain: 'Data Analyst',
    skills: ['skill-data-analysis', 'skill-sql-subqueries', 'skill-tableau', 'skill-eda'],
    prerequisites: ['skill-sql-subqueries', 'skill-tableau', 'skill-eda'],
    difficulty: 'advanced',
    estimated_minutes: 360,
    learning_style: ['project-based'],
    tags: ['capstone', 'portfolio-project', 'end-to-end'],
    external_url: 'https://demo.skillroute.ai/resources/capstone-ecommerce',
    rating: 4.98,
    isDemoResource: true,
    provider: 'SkillRoute Capstone Program'
  },

  // 2. Machine Learning Track Resources
  {
    id: 'res-linear-algebra-ml',
    title: 'Linear Algebra for Machine Learning',
    type: 'course',
    description: 'Vector spaces, dot products, projection, matrix decompositions, and PCA intuition.',
    domain: 'ML Engineer',
    skills: ['skill-linear-algebra'],
    prerequisites: [],
    difficulty: 'intermediate',
    estimated_minutes: 190,
    learning_style: ['visual', 'theory-first'],
    tags: ['math', 'linear-algebra', 'matrices'],
    external_url: 'https://demo.skillroute.ai/resources/linear-algebra-ml',
    rating: 4.85,
    isDemoResource: true,
    provider: '3Blue1Brown & FastAI'
  },
  {
    id: 'res-scikit-learn-mastery',
    title: 'Applied Machine Learning with Scikit-Learn',
    type: 'course',
    description: 'End-to-end ML pipelines: preprocessing, cross-validation, hyperparameter tuning, regression, and tree ensembles.',
    domain: 'ML Engineer',
    skills: ['skill-machine-learning', 'skill-feature-engineering'],
    prerequisites: ['skill-python', 'skill-pandas', 'skill-linear-algebra'],
    difficulty: 'intermediate',
    estimated_minutes: 260,
    learning_style: ['project-based', 'interactive'],
    tags: ['machine-learning', 'scikit-learn', 'xgboost'],
    external_url: 'https://demo.skillroute.ai/resources/scikit-learn-mastery',
    rating: 4.91,
    isDemoResource: true,
    provider: 'Coursera ML Specialization'
  },
  {
    id: 'res-churn-prediction-project',
    title: 'Project: Customer Churn Prediction & Model Explainability',
    type: 'project',
    description: 'Build an XGBoost classification model, tune with Optuna, and explain predictions using SHAP values.',
    domain: 'ML Engineer',
    skills: ['skill-machine-learning', 'skill-model-evaluation', 'skill-feature-engineering'],
    prerequisites: ['skill-machine-learning'],
    difficulty: 'intermediate',
    estimated_minutes: 240,
    learning_style: ['project-based'],
    tags: ['project', 'ml', 'shap', 'xgboost'],
    external_url: 'https://demo.skillroute.ai/resources/churn-prediction-project',
    rating: 4.93,
    isDemoResource: true,
    provider: 'SkillRoute Project Hub'
  },
  {
    id: 'res-pytorch-neural-networks',
    title: 'Deep Learning with PyTorch: From Tensors to CNNs',
    type: 'course',
    description: 'Neural network architectures, autograd, forward/backward passes, batch norm, and convolutional layers.',
    domain: 'ML Engineer',
    skills: ['skill-deep-learning', 'skill-pytorch'],
    prerequisites: ['skill-machine-learning', 'skill-linear-algebra'],
    difficulty: 'advanced',
    estimated_minutes: 300,
    learning_style: ['interactive', 'project-based'],
    tags: ['deep-learning', 'pytorch', 'neural-networks'],
    external_url: 'https://demo.skillroute.ai/resources/pytorch-deep-learning',
    rating: 4.9,
    isDemoResource: true,
    provider: 'DeepLearning.AI'
  },
  {
    id: 'res-mlops-fastapi-docker',
    title: 'Production MLOps: Serving Models with FastAPI & Docker',
    type: 'project',
    description: 'Package a trained PyTorch/Scikit-Learn model into a low-latency FastAPI microservice and containerize with Docker.',
    domain: 'ML Engineer',
    skills: ['skill-mlops', 'skill-fastapi', 'skill-docker'],
    prerequisites: ['skill-machine-learning', 'skill-fastapi', 'skill-docker'],
    difficulty: 'advanced',
    estimated_minutes: 270,
    learning_style: ['project-based'],
    tags: ['mlops', 'fastapi', 'docker', 'deployment'],
    external_url: 'https://demo.skillroute.ai/resources/mlops-deployment',
    rating: 4.96,
    isDemoResource: true,
    provider: 'MadeWithML'
  },

  // 3. Generative AI Track Resources
  {
    id: 'res-prompt-engineering-llm',
    title: 'Prompt Engineering & Structured LLM Programming',
    type: 'course',
    description: 'Master system prompts, Chain-of-Thought reasoning, few-shot prompting, JSON schema outputs, and temperature calibration.',
    domain: 'GenAI Engineer',
    skills: ['skill-llms'],
    prerequisites: ['skill-python'],
    difficulty: 'beginner',
    estimated_minutes: 150,
    learning_style: ['interactive', 'reading'],
    tags: ['prompt-engineering', 'llm', 'gemini'],
    external_url: 'https://demo.skillroute.ai/resources/prompt-engineering',
    rating: 4.88,
    isDemoResource: true,
    provider: 'Google Cloud Skills Boost'
  },
  {
    id: 'res-vector-embeddings-faiss',
    title: 'Embeddings & Vector Databases (FAISS & ChromaDB)',
    type: 'course',
    description: 'Text embedding models, cosine similarity indexing, HNSW graphs, and semantic similarity search with FAISS.',
    domain: 'GenAI Engineer',
    skills: ['skill-embeddings'],
    prerequisites: ['skill-python', 'skill-linear-algebra'],
    difficulty: 'intermediate',
    estimated_minutes: 180,
    learning_style: ['interactive', 'project-based'],
    tags: ['embeddings', 'faiss', 'vector-search'],
    external_url: 'https://demo.skillroute.ai/resources/embeddings-vector-db',
    rating: 4.9,
    isDemoResource: true,
    provider: 'Pinecone Learning Center'
  },
  {
    id: 'res-transformers-attention-deepdive',
    title: 'Attention & Transformers Architecture from Scratch',
    type: 'course',
    description: 'Implement scaled dot-product multi-head attention and decoder blocks step-by-step in PyTorch.',
    domain: 'GenAI Engineer',
    skills: ['skill-attention', 'skill-transformers'],
    prerequisites: ['skill-deep-learning', 'skill-pytorch'],
    difficulty: 'advanced',
    estimated_minutes: 280,
    learning_style: ['theory-first', 'project-based'],
    tags: ['transformers', 'attention', 'nlp', 'pytorch'],
    external_url: 'https://demo.skillroute.ai/resources/transformers-scratch',
    rating: 4.95,
    isDemoResource: true,
    provider: 'Andrej Karpathy NN Zero-to-Hero'
  },
  {
    id: 'res-rag-production-systems',
    title: 'Building Production RAG Systems with LangChain & Gemini',
    type: 'project',
    description: 'Multi-document ingestion, hierarchical chunking, hybrid keyword+vector search, reranking, and grounded response synthesis.',
    domain: 'GenAI Engineer',
    skills: ['skill-rag', 'skill-embeddings', 'skill-llms', 'skill-langchain'],
    prerequisites: ['skill-embeddings', 'skill-llms'],
    difficulty: 'advanced',
    estimated_minutes: 320,
    learning_style: ['project-based'],
    tags: ['rag', 'langchain', 'gemini', 'vector-search'],
    external_url: 'https://demo.skillroute.ai/resources/production-rag',
    rating: 4.97,
    isDemoResource: true,
    provider: 'SkillRoute GenAI Lab'
  },
  {
    id: 'res-ai-agents-tool-calling',
    title: 'Autonomous AI Agents: ReAct, Memory & Tool Calling',
    type: 'project',
    description: 'Construct an autonomous research and coding agent equipped with web search, SQL database querying, and python sandbox execution.',
    domain: 'GenAI Engineer',
    skills: ['skill-ai-agents', 'skill-rag', 'skill-fastapi'],
    prerequisites: ['skill-rag', 'skill-fastapi'],
    difficulty: 'advanced',
    estimated_minutes: 340,
    learning_style: ['project-based'],
    tags: ['agents', 'tool-calling', 'react-pattern', 'langgraph'],
    external_url: 'https://demo.skillroute.ai/resources/ai-agents-tools',
    rating: 4.98,
    isDemoResource: true,
    provider: 'SkillRoute Capstone Program'
  },

  // 4. Software Development Track Resources
  {
    id: 'res-git-github-mastery',
    title: 'Git & GitHub Collaboration Workflow',
    type: 'course',
    description: 'Feature branching, rebasing, interactive conflict resolution, pull request reviews, and GitHub Actions CI.',
    domain: 'Software Developer',
    skills: ['skill-git'],
    prerequisites: [],
    difficulty: 'beginner',
    estimated_minutes: 120,
    learning_style: ['interactive'],
    tags: ['git', 'github', 'version-control'],
    external_url: 'https://demo.skillroute.ai/resources/git-github-mastery',
    rating: 4.86,
    isDemoResource: true,
    provider: 'Pro Git Interactive'
  },
  {
    id: 'res-dsa-python-patterns',
    title: 'Data Structures & Algorithms in Python',
    type: 'practice',
    description: 'Sliding window, two pointers, binary search, tree traversals, dynamic programming, and Big-O efficiency analysis.',
    domain: 'Software Developer',
    skills: ['skill-data-structures'],
    prerequisites: ['skill-python'],
    difficulty: 'intermediate',
    estimated_minutes: 240,
    learning_style: ['interactive', 'project-based'],
    tags: ['dsa', 'algorithms', 'python', 'problem-solving'],
    external_url: 'https://demo.skillroute.ai/resources/dsa-python-patterns',
    rating: 4.92,
    isDemoResource: true,
    provider: 'NeetCode Algorithms'
  },
  {
    id: 'res-fastapi-backend-architecture',
    title: 'Building Scalable APIs with FastAPI & SQLAlchemy',
    type: 'course',
    description: 'Async database sessions, Pydantic v2 schemas, JWT authentication, background tasks, and clean service-layer design.',
    domain: 'Software Developer',
    skills: ['skill-fastapi', 'skill-sql'],
    prerequisites: ['skill-python', 'skill-sql'],
    difficulty: 'intermediate',
    estimated_minutes: 250,
    learning_style: ['project-based'],
    tags: ['fastapi', 'backend', 'sqlalchemy', 'rest-api'],
    external_url: 'https://demo.skillroute.ai/resources/fastapi-architecture',
    rating: 4.94,
    isDemoResource: true,
    provider: 'TestDriven.io'
  },
  {
    id: 'res-docker-microservices',
    title: 'Docker for Developers: Microservices & Containers',
    type: 'course',
    description: 'Write optimized Dockerfiles, manage multi-container apps with docker-compose, bind mounts, and container healthchecks.',
    domain: 'Software Developer',
    skills: ['skill-docker', 'skill-git'],
    prerequisites: ['skill-git'],
    difficulty: 'intermediate',
    estimated_minutes: 150,
    learning_style: ['project-based', 'interactive'],
    tags: ['docker', 'containers', 'devops'],
    external_url: 'https://demo.skillroute.ai/resources/docker-microservices',
    rating: 4.87,
    isDemoResource: true,
    provider: 'Docker Labs'
  },
  {
    id: 'res-system-design-case-studies',
    title: 'System Design: Designing Scalable Distributed Services',
    type: 'course',
    description: 'Real-world architectures: Rate limiters, URL shorteners, message queues (Kafka), caching (Redis), and database sharding.',
    domain: 'Software Developer',
    skills: ['skill-software-design', 'skill-data-structures'],
    prerequisites: ['skill-data-structures', 'skill-fastapi', 'skill-sql'],
    difficulty: 'advanced',
    estimated_minutes: 280,
    learning_style: ['reading', 'visual'],
    tags: ['system-design', 'architecture', 'scalability'],
    external_url: 'https://demo.skillroute.ai/resources/system-design-guide',
    rating: 4.96,
    isDemoResource: true,
    provider: 'ByteByteGo System Design'
  },

  // Additional 20+ Diverse Articles, Videos & Assessments
  {
    id: 'res-article-sql-execution-order',
    title: 'How SQL Engines Really Execute Queries (Logical Order)',
    type: 'article',
    description: 'Understand FROM -> ON -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.',
    domain: 'Data Analyst',
    skills: ['skill-sql', 'skill-sql-subqueries'],
    prerequisites: ['skill-sql'],
    difficulty: 'intermediate',
    estimated_minutes: 30,
    learning_style: ['reading'],
    tags: ['article', 'sql', 'query-optimization'],
    external_url: 'https://demo.skillroute.ai/resources/sql-execution-order',
    rating: 4.9,
    isDemoResource: true,
    provider: 'SQL Performance Blog'
  },
  {
    id: 'res-video-tableau-lod',
    title: 'Visual Guide to Level of Detail (LOD) in Tableau',
    type: 'video',
    description: '20-minute visual breakdown of FIXED, INCLUDE, and EXCLUDE calculations with practical business KPI examples.',
    domain: 'Data Analyst',
    skills: ['skill-tableau'],
    prerequisites: ['skill-tableau'],
    difficulty: 'intermediate',
    estimated_minutes: 25,
    learning_style: ['visual'],
    tags: ['video', 'tableau', 'lod-expressions'],
    external_url: 'https://demo.skillroute.ai/resources/tableau-lod-video',
    rating: 4.85,
    isDemoResource: true,
    provider: 'Data Viz Visualizer'
  },
  {
    id: 'res-article-rag-chunking',
    title: 'Optimal Chunking Strategies for RAG in 2026',
    type: 'article',
    description: 'Comparing semantic chunking, recursive character splitting, parent-child retrieval, and sentence windowing.',
    domain: 'GenAI Engineer',
    skills: ['skill-rag', 'skill-embeddings'],
    prerequisites: ['skill-rag'],
    difficulty: 'advanced',
    estimated_minutes: 40,
    learning_style: ['reading'],
    tags: ['article', 'rag', 'chunking', 'genai'],
    external_url: 'https://demo.skillroute.ai/resources/rag-chunking-guide',
    rating: 4.93,
    isDemoResource: true,
    provider: 'LlamaIndex Research Blog'
  },
  {
    id: 'res-video-shap-values',
    title: 'Intuitive SHAP & Feature Importance Explained Visually',
    type: 'video',
    description: 'Game theory foundations of Shapley values and how to interpret summary plots, waterfall charts, and force plots in Python.',
    domain: 'ML Engineer',
    skills: ['skill-model-evaluation', 'skill-machine-learning'],
    prerequisites: ['skill-machine-learning'],
    difficulty: 'intermediate',
    estimated_minutes: 35,
    learning_style: ['visual'],
    tags: ['video', 'explainable-ai', 'shap', 'ml'],
    external_url: 'https://demo.skillroute.ai/resources/shap-values-video',
    rating: 4.88,
    isDemoResource: true,
    provider: 'AI Visualized'
  }
];

export const ASSESSMENTS_DATA: AssessmentDefinition[] = [
  {
    id: 'assessment-sql-diagnostic',
    title: 'SQL Core Competency & Diagnostics',
    domain: 'Data Analyst',
    targetSkills: ['skill-sql', 'skill-sql-joins', 'skill-sql-aggregations', 'skill-sql-subqueries'],
    description: 'Comprehensive diagnostic test evaluating basic syntax, multi-table JOINs, conditional aggregations, and subqueries.',
    estimatedMinutes: 20,
    questions: [
      {
        id: 'q-sql-1',
        subSkill: 'SELECT & WHERE Filtering',
        question: 'Which query retrieves all active customers from California whose total lifetime spend exceeds $500?',
        difficulty: 'beginner',
        options: [
          { id: 'a', text: 'SELECT * FROM customers WHERE state = "CA" AND active = 1 AND spend > 500;' },
          { id: 'b', text: 'SELECT * FROM customers HAVING state = "CA" AND spend > 500;' },
          { id: 'c', text: 'GET ALL customers WHERE state IS "CA" AND active IS TRUE;' },
          { id: 'd', text: 'SELECT state, active FROM customers GROUP BY state;' }
        ],
        correctOptionId: 'a',
        explanation: 'The WHERE clause filters individual rows before grouping or aggregation based on boolean conditions.'
      },
      {
        id: 'q-sql-2',
        subSkill: 'Aggregation & GROUP BY',
        question: 'You want to calculate total revenue per department, but only show departments with total revenue over $100,000. What is the correct syntax?',
        codeSnippet: `SELECT department, SUM(salary) AS total_payroll\nFROM employees\n-- Fill in clauses here`,
        difficulty: 'beginner',
        options: [
          { id: 'a', text: 'WHERE SUM(salary) > 100000 GROUP BY department;' },
          { id: 'b', text: 'GROUP BY department HAVING SUM(salary) > 100000;' },
          { id: 'c', text: 'GROUP BY department WHERE total_payroll > 100000;' },
          { id: 'd', text: 'ORDER BY department FILTER (salary > 100000);' }
        ],
        correctOptionId: 'b',
        explanation: 'HAVING is used to filter groups created by GROUP BY after aggregate functions (like SUM) are calculated.'
      },
      {
        id: 'q-sql-3',
        subSkill: 'JOINs (INNER vs LEFT)',
        question: 'You need a list of ALL customers and their orders, including customers who have never placed any order. What JOIN type must you use?',
        codeSnippet: `SELECT c.name, o.order_id\nFROM customers c\n[ ??? ] orders o ON c.id = o.customer_id;`,
        difficulty: 'intermediate',
        options: [
          { id: 'a', text: 'INNER JOIN' },
          { id: 'b', text: 'CROSS JOIN' },
          { id: 'c', text: 'LEFT JOIN' },
          { id: 'd', text: 'NATURAL JOIN' }
        ],
        correctOptionId: 'c',
        explanation: 'LEFT JOIN preserves all records from the left table (customers), filling NULLs for non-matching records in the right table (orders).'
      },
      {
        id: 'q-sql-4',
        subSkill: 'JOINs (Multi-Table & NULLs)',
        question: 'In a query joining users, subscriptions, and payments with LEFT JOINs, what happens if a user exists but has no payments?',
        difficulty: 'intermediate',
        options: [
          { id: 'a', text: 'The entire user row is omitted from the output.' },
          { id: 'b', text: 'Payment columns will contain NULL values while user columns retain their values.' },
          { id: 'c', text: 'The database engine throws a runtime NULL pointer exception.' },
          { id: 'd', text: 'Payment columns default to 0 automatically.' }
        ],
        correctOptionId: 'b',
        explanation: 'LEFT JOIN maintains the primary entity and returns NULL across all joined fields that have no corresponding match.'
      },
      {
        id: 'q-sql-5',
        subSkill: 'Subqueries & CTEs',
        question: 'Which clause defines a reusable Common Table Expression (CTE) in SQL?',
        difficulty: 'intermediate',
        options: [
          { id: 'a', text: 'WITH temp_table AS (SELECT ...) SELECT * FROM temp_table;' },
          { id: 'b', text: 'CREATE TEMPORARY SELECT temp_table FROM ...;' },
          { id: 'c', text: 'DECLARE TABLE temp_table = (SELECT ...);' },
          { id: 'd', text: 'SUBQUERY temp_table := (SELECT ...);' }
        ],
        correctOptionId: 'a',
        explanation: 'The WITH clause defines a Common Table Expression (CTE), making modular query pipelines and recursion significantly cleaner.'
      },
      {
        id: 'q-sql-6',
        subSkill: 'Subqueries & Window Functions',
        question: 'How do you assign a row number ordered by transaction date partitioned by customer?',
        codeSnippet: `SELECT customer_id, amount, [ ??? ] as rank\nFROM transactions;`,
        difficulty: 'intermediate',
        options: [
          { id: 'a', text: 'ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY tx_date DESC)' },
          { id: 'b', text: 'COUNT() GROUP BY customer_id ORDER BY tx_date' },
          { id: 'c', text: 'RANK() FILTER (WHERE customer_id)' },
          { id: 'd', text: 'INDEX_BY(customer_id, tx_date)' }
        ],
        correctOptionId: 'a',
        explanation: 'ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...) is standard windowing syntax to calculate sequential rank per partition.'
      }
    ]
  },
  {
    id: 'assessment-stats-diagnostic',
    title: 'Statistics & Probability Diagnostic',
    domain: 'Data Analyst',
    targetSkills: ['skill-statistics', 'skill-probability', 'skill-ab-testing'],
    description: 'Tests understanding of distributions, confidence intervals, p-values, and experimental design.',
    estimatedMinutes: 15,
    questions: [
      {
        id: 'q-stat-1',
        subSkill: 'Hypothesis Testing & P-Values',
        question: 'A p-value of 0.02 in an A/B test with alpha = 0.05 indicates:',
        difficulty: 'intermediate',
        options: [
          { id: 'a', text: 'There is a 98% probability that the new variant is superior in production.' },
          { id: 'b', text: 'Assuming the null hypothesis is true, there is a 2% chance of observing a difference this extreme or more.' },
          { id: 'c', text: 'The effect size is exactly 2% higher than the baseline.' },
          { id: 'd', text: 'The experiment was underpowered and needs more samples.' }
        ],
        correctOptionId: 'b',
        explanation: 'A p-value is the probability of obtaining test results at least as extreme as observed, assuming the null hypothesis is correct.'
      },
      {
        id: 'q-stat-2',
        subSkill: 'Central Limit Theorem',
        question: 'According to the Central Limit Theorem, the distribution of sample means approaches normality as sample size increases when:',
        difficulty: 'intermediate',
        options: [
          { id: 'a', text: 'The underlying population must strictly be normally distributed.' },
          { id: 'b', text: 'The underlying population has finite variance, regardless of its original shape.' },
          { id: 'c', text: 'The sample size is exactly 30 and variance is infinite.' },
          { id: 'd', text: 'Only when data is categorical.' }
        ],
        correctOptionId: 'b',
        explanation: 'The CLT states sample means become normally distributed for any population with finite mean and variance as N grows sufficiently large.'
      }
    ]
  },
  {
    id: 'assessment-genai-rag',
    title: 'GenAI & RAG Architecture Assessment',
    domain: 'GenAI Engineer',
    targetSkills: ['skill-llms', 'skill-embeddings', 'skill-rag', 'skill-ai-agents'],
    description: 'Evaluates vector embeddings, chunking tradeoffs, retrieval reranking, and ReAct agent tool use.',
    estimatedMinutes: 20,
    questions: [
      {
        id: 'q-genai-1',
        subSkill: 'Vector Search & Embeddings',
        question: 'Why is Cosine Similarity frequently preferred over Euclidean Distance for text embeddings generated by normalized LLMs?',
        difficulty: 'intermediate',
        options: [
          { id: 'a', text: 'Cosine similarity measures directional alignment irrespective of vector magnitude.' },
          { id: 'b', text: 'Euclidean distance cannot be computed in high dimensions.' },
          { id: 'c', text: 'Cosine similarity is non-linear while Euclidean is strictly linear.' },
          { id: 'd', text: 'Cosine similarity avoids matrix multiplications.' }
        ],
        correctOptionId: 'a',
        explanation: 'Cosine similarity evaluates the cosine of the angle between vectors, capturing semantic orientation regardless of length variations.'
      },
      {
        id: 'q-genai-2',
        subSkill: 'RAG Retrieval Grounding',
        question: 'What is the primary benefit of adding a Cross-Encoder Reranker after initial bi-encoder vector retrieval in a RAG pipeline?',
        difficulty: 'advanced',
        options: [
          { id: 'a', text: 'It dramatically speeds up vector indexing by 10x.' },
          { id: 'b', text: 'It performs full cross-attention between query and retrieved passages for precise relevance scoring.' },
          { id: 'c', text: 'It converts PDFs directly into SQL tables.' },
          { id: 'd', text: 'It eliminates the need for an LLM generator.' }
        ],
        correctOptionId: 'b',
        explanation: 'Cross-encoders compute full joint attention between query and candidate documents, yielding significantly higher precision than approximate vector search alone.'
      }
    ]
  }
];

export const DEMO_LEARNER_ALEX: LearnerProfile = {
  learner_id: 'learner-alex-001',
  name: 'Alex',
  goal: 'Become a Data Analyst',
  target_role: 'Data Analyst',
  experience_level: 'beginner-intermediate',
  interests: ['Business Analytics', 'Data Visualization', 'SQL Modeling', 'Hands-on Projects'],
  learning_style: 'project-based',
  preferred_content_type: ['project', 'course', 'practice'],
  daily_available_minutes: 60,
  completed_resources: ['res-excel-mastery', 'res-python-foundations'],
  current_skill_levels: {
    'skill-excel': {
      level: 0.85,
      confidence: 0.90,
      source: 'user-confirmed',
      lastUpdated: new Date().toISOString()
    },
    'skill-python': {
      level: 0.65,
      confidence: 0.85,
      source: 'user-confirmed',
      lastUpdated: new Date().toISOString()
    },
    'skill-sql': {
      level: 0.25,
      confidence: 0.80,
      source: 'user-confirmed',
      lastUpdated: new Date().toISOString()
    },
    'skill-sql-joins': {
      level: 0.20,
      confidence: 0.70,
      source: 'ai-inferred',
      lastUpdated: new Date().toISOString()
    },
    'skill-sql-subqueries': {
      level: 0.15,
      confidence: 0.70,
      source: 'ai-inferred',
      lastUpdated: new Date().toISOString()
    },
    'skill-sql-aggregations': {
      level: 0.25,
      confidence: 0.70,
      source: 'ai-inferred',
      lastUpdated: new Date().toISOString()
    },
    'skill-statistics': {
      level: 0.30,
      confidence: 0.85,
      source: 'user-confirmed',
      lastUpdated: new Date().toISOString()
    },
    'skill-tableau': {
      level: 0.15,
      confidence: 0.75,
      source: 'user-confirmed',
      lastUpdated: new Date().toISOString()
    },
    'skill-pandas': {
      level: 0.50,
      confidence: 0.75,
      source: 'ai-inferred',
      lastUpdated: new Date().toISOString()
    },
    'skill-visualization': {
      level: 0.40,
      confidence: 0.70,
      source: 'ai-inferred',
      lastUpdated: new Date().toISOString()
    }
  },
  assessment_results: [],
  feedback_history: [],
  overall_progress: 22,
  isDemoLearner: true
};
