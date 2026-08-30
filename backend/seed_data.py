SKILLS = [
    {
        "id": "skill-excel",
        "name": "Excel & Spreadsheets",
        "category": "Data Fundamentals",
        "description": "Data manipulation, PivotTables, VLOOKUP/XLOOKUP, and structured formula modeling.",
        "difficulty": "beginner",
        "prerequisites": [],
        "related_skills": ["skill-sql", "skill-data-cleaning"],
        "importanceByRole": {"Data Analyst": 0.85, "Software Developer": 0.30, "ML Engineer": 0.30, "GenAI Engineer": 0.20}
    },
    {
        "id": "skill-python",
        "name": "Python Programming",
        "category": "Programming",
        "description": "Core syntax, control flow, functions, OOP, and data structures in Python.",
        "difficulty": "beginner",
        "prerequisites": [],
        "related_skills": ["skill-pandas", "skill-data-structures", "skill-fastapi"],
        "importanceByRole": {"Data Analyst": 0.75, "ML Engineer": 0.95, "GenAI Engineer": 0.95, "Software Developer": 0.85}
    },
    {
        "id": "skill-sql",
        "name": "SQL & Relational Databases",
        "category": "Data Management",
        "description": "Relational database querying, SELECT statements, filtering, and table schema design.",
        "difficulty": "beginner",
        "prerequisites": [],
        "related_skills": ["skill-sql-joins", "skill-sql-aggregations", "skill-excel"],
        "importanceByRole": {"Data Analyst": 0.90, "Software Developer": 0.80, "ML Engineer": 0.70, "GenAI Engineer": 0.60}
    },
    {
        "id": "skill-sql-joins",
        "name": "SQL JOINs & Relationships",
        "category": "Data Management",
        "description": "INNER, LEFT, RIGHT, FULL OUTER JOINs, self-joins, and relational integrity.",
        "difficulty": "intermediate",
        "prerequisites": ["skill-sql"],
        "related_skills": ["skill-sql-subqueries", "skill-sql-aggregations"],
        "importanceByRole": {"Data Analyst": 0.90, "Software Developer": 0.80, "ML Engineer": 0.65, "GenAI Engineer": 0.50}
    },
    {
        "id": "skill-sql-subqueries",
        "name": "SQL Subqueries & CTEs",
        "category": "Data Management",
        "description": "Correlated subqueries, Common Table Expressions (WITH clauses), and Window functions.",
        "difficulty": "intermediate",
        "prerequisites": ["skill-sql-joins"],
        "related_skills": ["skill-sql-aggregations", "skill-data-analysis"],
        "importanceByRole": {"Data Analyst": 0.85, "Software Developer": 0.75, "ML Engineer": 0.60, "GenAI Engineer": 0.50}
    },
    {
        "id": "skill-sql-aggregations",
        "name": "SQL Aggregations & Grouping",
        "category": "Data Management",
        "description": "GROUP BY, HAVING, conditional aggregations (CASE WHEN), and summary statistics.",
        "difficulty": "beginner",
        "prerequisites": ["skill-sql"],
        "related_skills": ["skill-sql-joins", "skill-data-analysis"],
        "importanceByRole": {"Data Analyst": 0.90, "Software Developer": 0.70, "ML Engineer": 0.60, "GenAI Engineer": 0.40}
    },
    {
        "id": "skill-pandas",
        "name": "Pandas & NumPy Data Wrangling",
        "category": "Data Analysis",
        "description": "Vectorized operations, dataframes, indexing, merging, and reshaping data in Python.",
        "difficulty": "intermediate",
        "prerequisites": ["skill-python"],
        "related_skills": ["skill-data-cleaning", "skill-eda", "skill-data-analysis"],
        "importanceByRole": {"Data Analyst": 0.85, "ML Engineer": 0.90, "GenAI Engineer": 0.75, "Software Developer": 0.50}
    },
    {
        "id": "skill-data-cleaning",
        "name": "Data Cleaning & Preprocessing",
        "category": "Data Analysis",
        "description": "Handling nulls, duplicates, data normalization, outlier detection, and type casting.",
        "difficulty": "beginner",
        "prerequisites": ["skill-excel", "skill-python"],
        "related_skills": ["skill-pandas", "skill-eda"],
        "importanceByRole": {"Data Analyst": 0.90, "ML Engineer": 0.85, "GenAI Engineer": 0.70, "Software Developer": 0.40}
    },
    {
        "id": "skill-statistics",
        "name": "Descriptive & Inferential Statistics",
        "category": "Mathematics",
        "description": "Distributions, central tendency, variance, hypothesis testing, confidence intervals, p-values.",
        "difficulty": "intermediate",
        "prerequisites": [],
        "related_skills": ["skill-probability", "skill-ab-testing", "skill-eda"],
        "importanceByRole": {"Data Analyst": 0.80, "ML Engineer": 0.85, "GenAI Engineer": 0.65, "Software Developer": 0.40}
    },
    {
        "id": "skill-probability",
        "name": "Probability & Distributions",
        "category": "Mathematics",
        "description": "Bayesian probability, random variables, normal/binomial/Poisson distributions.",
        "difficulty": "intermediate",
        "prerequisites": ["skill-statistics"],
        "related_skills": ["skill-machine-learning", "skill-statistics"],
        "importanceByRole": {"Data Analyst": 0.70, "ML Engineer": 0.85, "GenAI Engineer": 0.70, "Software Developer": 0.30}
    },
    {
        "id": "skill-eda",
        "name": "Exploratory Data Analysis (EDA)",
        "category": "Data Analysis",
        "description": "Hypothesis generation, correlation analysis, multivariate exploration, and statistical summaries.",
        "difficulty": "intermediate",
        "prerequisites": ["skill-pandas", "skill-statistics"],
        "related_skills": ["skill-visualization", "skill-data-analysis"],
        "importanceByRole": {"Data Analyst": 0.85, "ML Engineer": 0.85, "GenAI Engineer": 0.60, "Software Developer": 0.30}
    },
    {
        "id": "skill-visualization",
        "name": "Data Visualization & Storytelling",
        "category": "Visualization",
        "description": "Matplotlib, Seaborn, Tableau/PowerBI visual charts, perceptual design, executive storytelling.",
        "difficulty": "beginner",
        "prerequisites": ["skill-excel"],
        "related_skills": ["skill-tableau", "skill-dashboarding"],
        "importanceByRole": {"Data Analyst": 0.90, "ML Engineer": 0.65, "GenAI Engineer": 0.50, "Software Developer": 0.40}
    },
    {
        "id": "skill-tableau",
        "name": "Tableau & BI Dashboards",
        "category": "Visualization",
        "description": "Calculated fields, LOD expressions, interactive filters, dashboard layout, and publishing.",
        "difficulty": "intermediate",
        "prerequisites": ["skill-visualization", "skill-sql"],
        "related_skills": ["skill-dashboarding", "skill-business-analytics"],
        "importanceByRole": {"Data Analyst": 0.85, "ML Engineer": 0.40, "GenAI Engineer": 0.30, "Software Developer": 0.30}
    },
    {
        "id": "skill-ab-testing",
        "name": "A/B Testing & Experimentation",
        "category": "Analytics",
        "description": "Sample size determination, statistical power, randomized control trials, metrics lift analysis.",
        "difficulty": "advanced",
        "prerequisites": ["skill-statistics", "skill-sql-subqueries"],
        "related_skills": ["skill-business-analytics", "skill-eda"],
        "importanceByRole": {"Data Analyst": 0.75, "ML Engineer": 0.70, "GenAI Engineer": 0.50, "Software Developer": 0.40}
    },
    {
        "id": "skill-data-analysis",
        "name": "End-to-End Business Analytics",
        "category": "Analytics",
        "description": "Translating business questions into analytical queries, KPI trees, and strategic recommendations.",
        "difficulty": "advanced",
        "prerequisites": ["skill-sql-subqueries", "skill-tableau", "skill-eda"],
        "related_skills": ["skill-ab-testing"],
        "importanceByRole": {"Data Analyst": 0.95, "ML Engineer": 0.60, "GenAI Engineer": 0.50, "Software Developer": 0.40}
    }
]

ROLE_TARGETS = {
    "Data Analyst": {
        "skill-excel": 0.80,
        "skill-python": 0.70,
        "skill-sql": 0.85,
        "skill-sql-joins": 0.85,
        "skill-sql-subqueries": 0.75,
        "skill-sql-aggregations": 0.85,
        "skill-pandas": 0.80,
        "skill-data-cleaning": 0.85,
        "skill-statistics": 0.75,
        "skill-probability": 0.65,
        "skill-eda": 0.80,
        "skill-visualization": 0.85,
        "skill-tableau": 0.80,
        "skill-ab-testing": 0.70,
        "skill-data-analysis": 0.85
    }
}

RESOURCES = [
    {
        "id": "res-excel-mastery",
        "title": "Excel for Analytics: PivotTables & Formulas",
        "type": "course",
        "description": "Master spreadsheet modeling, advanced XLOOKUPs, data cleaning formulas, and interactive dashboard pivot tables.",
        "domain": "Data Analyst",
        "skills": ["skill-excel", "skill-data-cleaning"],
        "prerequisites": [],
        "difficulty": "beginner",
        "estimated_minutes": 180,
        "learning_style": ["project-based", "interactive"],
        "tags": ["excel", "spreadsheets", "data-cleaning"],
        "external_url": "https://demo.skillroute.ai/resources/excel-analytics",
        "rating": 4.8,
        "isDemoResource": True,
        "provider": "SkillRoute Academy"
    },
    {
        "id": "res-python-foundations",
        "title": "Python for Data Analysis Crash Course",
        "type": "course",
        "description": "Hands-on introduction to Python syntax, functions, data manipulation with lists and dictionaries, and Jupyter notebooks.",
        "domain": "Data Analyst",
        "skills": ["skill-python"],
        "prerequisites": [],
        "difficulty": "beginner",
        "estimated_minutes": 240,
        "learning_style": ["project-based", "interactive"],
        "tags": ["python", "programming", "basics"],
        "external_url": "https://demo.skillroute.ai/resources/python-foundations",
        "rating": 4.9,
        "isDemoResource": True,
        "provider": "DataCamp Interactive Lab"
    },
    {
        "id": "res-sql-fundamentals",
        "title": "SQL Querying Fundamentals: Zero to Queries",
        "type": "course",
        "description": "Learn relational database schemas, SELECT, WHERE filtering, ORDER BY, and writing foundational SQL statements.",
        "domain": "Data Analyst",
        "skills": ["skill-sql"],
        "prerequisites": [],
        "difficulty": "beginner",
        "estimated_minutes": 210,
        "learning_style": ["interactive", "project-based"],
        "tags": ["sql", "database", "select"],
        "external_url": "https://demo.skillroute.ai/resources/sql-fundamentals",
        "rating": 4.85,
        "isDemoResource": True,
        "provider": "Mode SQL Tutorial"
    },
    {
        "id": "res-sql-joins-practice",
        "title": "SQL Multi-Table JOINs & Relationships Lab",
        "type": "practice",
        "description": "Interactive query challenges drilling INNER JOIN, LEFT JOIN, FULL OUTER JOIN, and self-joins on e-commerce schemas.",
        "domain": "Data Analyst",
        "skills": ["skill-sql-joins"],
        "prerequisites": ["skill-sql"],
        "difficulty": "intermediate",
        "estimated_minutes": 120,
        "learning_style": ["interactive", "project-based"],
        "tags": ["sql", "joins", "relationships", "hands-on"],
        "external_url": "https://demo.skillroute.ai/resources/sql-joins-lab",
        "rating": 4.9,
        "isDemoResource": True,
        "provider": "LeetCode Database Lab"
    },
    {
        "id": "res-remedial-sql-joins-drill",
        "title": "JOIN Mastery & Visual Venn Diagnostics (Remedial Lab)",
        "type": "practice",
        "description": "Targeted visual drills clarifying row-matching edge cases, Cartesian products, and NULL handling in LEFT JOINs.",
        "domain": "Data Analyst",
        "skills": ["skill-sql-joins"],
        "prerequisites": ["skill-sql"],
        "difficulty": "beginner",
        "estimated_minutes": 75,
        "learning_style": ["interactive", "visual"],
        "tags": ["remedial", "joins", "sql-repair"],
        "external_url": "https://demo.skillroute.ai/resources/remedial-joins",
        "rating": 4.95,
        "isDemoResource": True,
        "provider": "SkillRoute Adaptive Remedial"
    },
    {
        "id": "res-remedial-sql-subquery-drill",
        "title": "Subquery & CTE Deconstruction Workshop (Remedial Lab)",
        "type": "practice",
        "description": "Step-by-step modular breakdown of nested SELECT statements into readable CTEs with immediate sandbox validation.",
        "domain": "Data Analyst",
        "skills": ["skill-sql-subqueries"],
        "prerequisites": ["skill-sql-joins"],
        "difficulty": "intermediate",
        "estimated_minutes": 80,
        "learning_style": ["interactive", "project-based"],
        "tags": ["remedial", "subqueries", "sql-repair"],
        "external_url": "https://demo.skillroute.ai/resources/remedial-subqueries",
        "rating": 4.92,
        "isDemoResource": True,
        "provider": "SkillRoute Adaptive Remedial"
    }
]

DEMO_ALEX = {
    "learner_id": "learner-alex-001",
    "name": "Alex",
    "goal": "Become a Data Analyst",
    "target_role": "Data Analyst",
    "experience_level": "beginner-intermediate",
    "interests": ["Business Analytics", "Data Visualization", "SQL Modeling"],
    "learning_style": "project-based",
    "preferred_content_type": ["project", "course", "practice"],
    "daily_available_minutes": 60,
    "completed_resources": ["res-excel-mastery", "res-python-foundations"],
    "current_skill_levels": {
        "skill-excel": {"level": 0.85, "confidence": 0.9, "source": "user-confirmed"},
        "skill-python": {"level": 0.65, "confidence": 0.85, "source": "user-confirmed"},
        "skill-sql": {"level": 0.25, "confidence": 0.8, "source": "user-confirmed"},
        "skill-sql-joins": {"level": 0.20, "confidence": 0.7, "source": "ai-inferred"},
        "skill-sql-subqueries": {"level": 0.15, "confidence": 0.7, "source": "ai-inferred"},
        "skill-statistics": {"level": 0.30, "confidence": 0.85, "source": "user-confirmed"},
        "skill-tableau": {"level": 0.15, "confidence": 0.75, "source": "user-confirmed"}
    },
    "assessment_results": [],
    "feedback_history": [],
    "overall_progress": 22.0
}
