// AI-ready study plan data model.
// Each item is a self-contained "study mission" that can be generated
// dynamically by StudyFlow AI in the future — no hardcoded UI, just data.

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD'
export type PriorityLabel = 'HIGH PRIORITY' | 'EXAM SOON' | 'REVIEW' | 'PRACTICE' | 'NEW TOPIC'
export type FlowStage = 'Learn' | 'Practice' | 'Review' | 'Apply' | 'Test'

export type SessionBlock = { label: string; ratio: number }
export type QuizQuestion = { question: string; answer: string }

export type StudyPlanItem = {
  day: number
  dayLabel: string
  date: string
  dateLabel: string
  subject: string
  topic: string
  duration: number
  difficulty: Difficulty
  priority: PriorityLabel
  examRelevance: string
  flowStage: FlowStage
  flowStageDescription: string
  learningGoal: string
  whyToday: string
  learningObjective: string
  subtopics: string[]
  sessionBreakdown: SessionBlock[]
  activeLearningTasks: string[]
  finishLine: string[]
  quiz: QuizQuestion[]
  reflection: string[]
  accent: string
}

/** Compute minutes for a block from its ratio and the total session duration. */
export function blockMinutes(block: SessionBlock, totalDuration: number): number {
  return Math.max(1, Math.round(totalDuration * block.ratio))
}

export const studyPlan: StudyPlanItem[] = [
  {
    day: 1,
    dayLabel: 'DAY 01',
    date: 'AUG 22',
    dateLabel: 'THU',
    subject: 'Machine Learning',
    topic: 'Classification',
    duration: 45,
    difficulty: 'MEDIUM',
    priority: 'HIGH PRIORITY',
    examRelevance: 'Core exam topic — appears in 3 of last 5 papers',
    flowStage: 'Learn',
    flowStageDescription: 'Learn fundamentals',
    learningGoal: 'Understand classification fundamentals and prepare for Logistic Regression.',
    whyToday: 'Classification is the foundation for the upcoming Logistic Regression practical, so understanding this concept first will make the practical easier.',
    learningObjective: 'By the end of this session you should understand what classification is, how it differs from regression, and be able to identify the main families of classification algorithms.',
    subtopics: [
      'What is classification?',
      'Binary vs multiclass classification',
      'Logistic Regression',
      'K-Nearest Neighbors',
      'Naive Bayes',
      'Support Vector Machines',
    ],
    sessionBreakdown: [
      { label: 'Learn the concept', ratio: 0.25 },
      { label: 'Study examples', ratio: 0.3 },
      { label: 'Practice', ratio: 0.2 },
      { label: 'Quick quiz', ratio: 0.1 },
      { label: 'Review', ratio: 0.15 },
    ],
    activeLearningTasks: [
      'Explain classification in your own words.',
      'Compare Logistic Regression and KNN.',
      'Write one real-world classification example.',
      'Solve one small practice problem.',
    ],
    finishLine: [
      'Define classification',
      'Distinguish binary and multiclass classification',
      'Explain how Logistic Regression is used for classification',
      'Identify a suitable classification algorithm for a simple problem',
    ],
    quiz: [
      { question: 'What distinguishes classification from regression?', answer: 'Classification predicts discrete labels (categories), while regression predicts continuous numeric values.' },
      { question: 'What is the difference between binary and multiclass classification?', answer: 'Binary classification has two possible outcomes (e.g., spam or not spam). Multiclass classification has three or more (e.g., email as work, personal, or social).' },
      { question: 'Which algorithm is simplest for binary classification?', answer: 'Logistic Regression is often the simplest and most interpretable choice for binary classification.' },
      { question: 'What does KNN stand for and when is it useful?', answer: 'K-Nearest Neighbors. It is useful when the decision boundary is irregular and the dataset is small, since it makes no assumptions about data distribution.' },
    ],
    reflection: ['What did I learn?', 'What am I still confused about?'],
    accent: 'coral',
  },
  {
    day: 2,
    dayLabel: 'DAY 02',
    date: 'AUG 23',
    dateLabel: 'FRI',
    subject: 'Advanced Java',
    topic: 'JDBC',
    duration: 60,
    difficulty: 'MEDIUM',
    priority: 'EXAM SOON',
    examRelevance: 'Exam on Aug 30 — high weightage practical',
    flowStage: 'Learn',
    flowStageDescription: 'Learn + examples',
    learningGoal: 'Connect Java applications to databases using JDBC and run basic SQL queries.',
    whyToday: 'JDBC is the backbone of every Java database practical in your syllabus. Getting it solid now gives you two full days to practice before the exam.',
    learningObjective: 'By the end of this session you should be able to establish a JDBC connection, execute queries, and process result sets in a Java application.',
    subtopics: [
      'JDBC architecture and drivers',
      'Connecting to a database',
      'Statement vs PreparedStatement',
      'Executing queries and updates',
      'Processing ResultSet',
      'Connection pooling basics',
    ],
    sessionBreakdown: [
      { label: 'Learn the concept', ratio: 0.2 },
      { label: 'Study examples', ratio: 0.35 },
      { label: 'Practice', ratio: 0.2 },
      { label: 'Quick quiz', ratio: 0.1 },
      { label: 'Review', ratio: 0.15 },
    ],
    activeLearningTasks: [
      'Write the steps to connect Java to a database from memory.',
      'Compare Statement and PreparedStatement with one example each.',
      'Trace what happens when a ResultSet is processed.',
      'Write a small JDBC program that reads one row.',
    ],
    finishLine: [
      'Explain the JDBC connection lifecycle',
      'Differentiate Statement and PreparedStatement',
      'Write a basic JDBC query program',
      'Describe how ResultSet iterates over rows',
    ],
    quiz: [
      { question: 'What is the role of DriverManager in JDBC?', answer: 'DriverManager manages a list of database drivers and establishes a connection between the Java application and the database.' },
      { question: 'Why prefer PreparedStatement over Statement?', answer: 'PreparedStatement prevents SQL injection, supports parameterized queries, and can pre-compile for better performance on repeated executions.' },
      { question: 'What does ResultSet.next() return?', answer: 'It returns a boolean — true if there is a next row to read, false when there are no more rows.' },
      { question: 'What are the four JDBC driver types?', answer: 'JDBC-ODBC bridge, Native API, Network Protocol (middleware), and Pure Java (thin) drivers.' },
    ],
    reflection: ['What did I learn?', 'What am I still confused about?'],
    accent: 'blue',
  },
  {
    day: 3,
    dayLabel: 'DAY 03',
    date: 'AUG 24',
    dateLabel: 'SAT',
    subject: 'Cloud Computing',
    topic: 'Virtualization',
    duration: 45,
    difficulty: 'EASY',
    priority: 'NEW TOPIC',
    examRelevance: 'Foundational topic — supports later cloud questions',
    flowStage: 'Learn',
    flowStageDescription: 'Learn fundamentals',
    learningGoal: 'Understand virtualization concepts and how they enable cloud computing.',
    whyToday: 'Virtualization is the technology that makes cloud computing possible. Understanding it now gives context for every cloud topic that follows.',
    learningObjective: 'By the end of this session you should understand what virtualization is, the types of hypervisors, and how virtualization enables resource sharing in the cloud.',
    subtopics: [
      'What is virtualization?',
      'Hypervisor types (Type 1 vs Type 2)',
      'Virtual machines vs containers',
      'Resource pooling and isolation',
      'Virtualization in cloud models (IaaS, PaaS, SaaS)',
    ],
    sessionBreakdown: [
      { label: 'Learn the concept', ratio: 0.25 },
      { label: 'Study examples', ratio: 0.3 },
      { label: 'Practice', ratio: 0.2 },
      { label: 'Quick quiz', ratio: 0.1 },
      { label: 'Review', ratio: 0.15 },
    ],
    activeLearningTasks: [
      'Explain virtualization to someone who has never heard of it.',
      'List two differences between VMs and containers.',
      'Draw a simple diagram of a Type 1 vs Type 2 hypervisor.',
      'Match each cloud model (IaaS/PaaS/SaaS) to a real product.',
    ],
    finishLine: [
      'Define virtualization',
      'Distinguish Type 1 and Type 2 hypervisors',
      'Compare virtual machines and containers',
      'Explain how virtualization enables cloud computing',
    ],
    quiz: [
      { question: 'What is a hypervisor?', answer: 'A hypervisor is software that creates and manages virtual machines, allocating physical resources to each VM.' },
      { question: 'What is the main difference between Type 1 and Type 2 hypervisors?', answer: 'Type 1 runs directly on hardware (bare-metal), while Type 2 runs on top of a host operating system.' },
      { question: 'How do containers differ from virtual machines?', answer: 'Containers share the host OS kernel and are lighter weight, while VMs include a full guest OS and are more isolated.' },
      { question: 'Which cloud model gives you the most control over the infrastructure?', answer: 'IaaS (Infrastructure as a Service) provides the most control, letting you manage OS, runtime, and applications.' },
    ],
    reflection: ['What did I learn?', 'What am I still confused about?'],
    accent: 'sand',
  },
  {
    day: 4,
    dayLabel: 'DAY 04',
    date: 'AUG 25',
    dateLabel: 'SUN',
    subject: 'Machine Learning',
    topic: 'Model Evaluation',
    duration: 35,
    difficulty: 'HARD',
    priority: 'PRACTICE',
    examRelevance: 'Frequently tested — evaluation metrics are a common exam question',
    flowStage: 'Practice',
    flowStageDescription: 'Practice and apply',
    learningGoal: 'Evaluate ML models using the right metrics and interpret confusion matrices.',
    whyToday: 'You learned classification on Day 1 — now it is time to practice evaluating models, which is where most exam marks are won or lost.',
    learningObjective: 'By the end of this session you should be able to compute and interpret accuracy, precision, recall, and F1-score from a confusion matrix.',
    subtopics: [
      'Confusion matrix',
      'Accuracy, precision, recall',
      'F1-score',
      'Precision-recall tradeoff',
      'Cross-validation basics',
    ],
    sessionBreakdown: [
      { label: 'Review concepts', ratio: 0.1 },
      { label: 'Practice problems', ratio: 0.35 },
      { label: 'Apply to scenario', ratio: 0.25 },
      { label: 'Quick quiz', ratio: 0.15 },
      { label: 'Review', ratio: 0.15 },
    ],
    activeLearningTasks: [
      'Build a confusion matrix from a given set of predictions.',
      'Calculate precision and recall from your confusion matrix.',
      'Explain when accuracy is a misleading metric.',
      'Compare two models using F1-score.',
    ],
    finishLine: [
      'Construct a confusion matrix from predictions',
      'Calculate precision, recall, and F1-score',
      'Explain the precision-recall tradeoff',
      'Choose an appropriate metric for an imbalanced dataset',
    ],
    quiz: [
      { question: 'What does precision measure?', answer: 'Precision measures the proportion of positive predictions that are actually correct: TP / (TP + FP).' },
      { question: 'When is accuracy a poor metric?', answer: 'When the dataset is imbalanced — a model can achieve high accuracy by always predicting the majority class.' },
      { question: 'What is the F1-score?', answer: 'The harmonic mean of precision and recall: 2 × (precision × recall) / (precision + recall). It balances both metrics.' },
      { question: 'What does a false negative represent?', answer: 'A false negative is a positive instance that the model incorrectly classified as negative.' },
    ],
    reflection: ['What did I learn?', 'What am I still confused about?'],
    accent: 'coral',
  },
  {
    day: 5,
    dayLabel: 'DAY 05',
    date: 'AUG 26',
    dateLabel: 'MON',
    subject: 'Information & Network Security',
    topic: 'Cryptography',
    duration: 45,
    difficulty: 'MEDIUM',
    priority: 'NEW TOPIC',
    examRelevance: 'New subject — likely 2 questions in the exam',
    flowStage: 'Learn',
    flowStageDescription: 'Learn fundamentals',
    learningGoal: 'Understand symmetric and asymmetric cryptography and their use cases.',
    whyToday: 'Cryptography is a new subject in your plan. Starting it now gives you time to absorb the concepts before mixing it with revision.',
    learningObjective: 'By the end of this session you should understand the difference between symmetric and asymmetric encryption, and be able to describe common algorithms in each category.',
    subtopics: [
      'Basics of cryptography',
      'Symmetric encryption (AES, DES)',
      'Asymmetric encryption (RSA)',
      'Hash functions (SHA)',
      'Digital signatures',
    ],
    sessionBreakdown: [
      { label: 'Learn the concept', ratio: 0.25 },
      { label: 'Study examples', ratio: 0.3 },
      { label: 'Practice', ratio: 0.2 },
      { label: 'Quick quiz', ratio: 0.1 },
      { label: 'Review', ratio: 0.15 },
    ],
    activeLearningTasks: [
      'Explain symmetric vs asymmetric encryption with an analogy.',
      'List one advantage and one disadvantage of each type.',
      'Describe what a hash function does and why it is one-way.',
      'Outline how a digital signature verifies authenticity.',
    ],
    finishLine: [
      'Differentiate symmetric and asymmetric encryption',
      'Name two algorithms for each type',
      'Explain the purpose of a hash function',
      'Describe how digital signatures work',
    ],
    quiz: [
      { question: 'What is the main difference between symmetric and asymmetric encryption?', answer: 'Symmetric encryption uses one shared key for both encryption and decryption. Asymmetric encryption uses a public key to encrypt and a private key to decrypt.' },
      { question: 'Why are hash functions called one-way?', answer: 'Because you cannot reverse a hash to recover the original input — they are designed to be computationally infeasible to invert.' },
      { question: 'What does a digital signature prove?', answer: 'It proves the message came from the claimed sender (authenticity) and was not altered in transit (integrity).' },
      { question: 'Which is faster — symmetric or asymmetric encryption?', answer: 'Symmetric encryption is significantly faster, making it better for large volumes of data.' },
    ],
    reflection: ['What did I learn?', 'What am I still confused about?'],
    accent: 'sage',
  },
  {
    day: 6,
    dayLabel: 'DAY 06',
    date: 'AUG 27',
    dateLabel: 'TUE',
    subject: 'Advanced Java',
    topic: 'Servlets',
    duration: 50,
    difficulty: 'MEDIUM',
    priority: 'EXAM SOON',
    examRelevance: 'Exam on Aug 30 — practical component likely',
    flowStage: 'Learn',
    flowStageDescription: 'Learn + practice',
    learningGoal: 'Build a basic Java Servlet that handles HTTP requests and responses.',
    whyToday: 'Servlets are the bridge between JDBC and web applications. With JDBC already covered, this connects your database to the web — a common exam practical.',
    learningObjective: 'By the end of this session you should be able to write a basic servlet, understand its lifecycle, and handle a simple HTTP GET request.',
    subtopics: [
      'Servlet lifecycle (init, service, destroy)',
      'HTTP request and response objects',
      'GET vs POST handling',
      'Request parameters and attributes',
      'Servlet configuration and deployment',
    ],
    sessionBreakdown: [
      { label: 'Learn the concept', ratio: 0.2 },
      { label: 'Study examples', ratio: 0.3 },
      { label: 'Practice', ratio: 0.25 },
      { label: 'Quick quiz', ratio: 0.1 },
      { label: 'Review', ratio: 0.15 },
    ],
    activeLearningTasks: [
      'List the three servlet lifecycle methods and when each is called.',
      'Write a servlet that reads a request parameter and prints it.',
      'Compare GET and POST — when would you use each?',
      'Trace a request from browser to servlet to response.',
    ],
    finishLine: [
      'Describe the servlet lifecycle',
      'Write a basic doGet or doPost method',
      'Read a parameter from an HTTP request',
      'Explain the difference between GET and POST',
    ],
    quiz: [
      { question: 'What are the three servlet lifecycle methods?', answer: 'init(), service(), and destroy(). init runs once on startup, service handles each request, and destroy runs once on shutdown.' },
      { question: 'Which method handles HTTP GET in a servlet?', answer: 'doGet(HttpServletRequest, HttpServletResponse) handles HTTP GET requests.' },
      { question: 'How do you read a parameter from a request?', answer: 'Use request.getParameter("paramName") which returns the value as a String.' },
      { question: 'What is the difference between GET and POST?', answer: 'GET appends parameters to the URL and is for retrieving data. POST sends parameters in the body and is for submitting data that changes server state.' },
    ],
    reflection: ['What did I learn?', 'What am I still confused about?'],
    accent: 'blue',
  },
  {
    day: 7,
    dayLabel: 'DAY 07',
    date: 'AUG 28',
    dateLabel: 'WED',
    subject: 'Machine Learning',
    topic: 'Logistic Regression',
    duration: 60,
    difficulty: 'HARD',
    priority: 'HIGH PRIORITY',
    examRelevance: 'Highest weightage topic — practical task expected',
    flowStage: 'Apply',
    flowStageDescription: 'Apply concepts through a practical task',
    learningGoal: 'Apply Logistic Regression to a real dataset and interpret the results.',
    whyToday: 'You built the foundation on Day 1 and practiced evaluation on Day 4. Now you bring it together with a hands-on Logistic Regression practical — exactly what the exam will ask.',
    learningObjective: 'By the end of this session you should be able to apply Logistic Regression to a dataset, interpret the coefficients, and evaluate the model using the metrics from Day 4.',
    subtopics: [
      'Logistic Regression intuition',
      'The sigmoid function',
      'Interpreting coefficients',
      'Decision boundary',
      'Training and prediction',
      'Connecting to Day 4 evaluation metrics',
    ],
    sessionBreakdown: [
      { label: 'Review concepts', ratio: 0.15 },
      { label: 'Apply to practical', ratio: 0.4 },
      { label: 'Practice', ratio: 0.2 },
      { label: 'Quick quiz', ratio: 0.1 },
      { label: 'Review', ratio: 0.15 },
    ],
    activeLearningTasks: [
      'Write the sigmoid function and explain what it does.',
      'Train a Logistic Regression model on a sample dataset.',
      'Interpret one coefficient from your trained model.',
      'Evaluate your model using a confusion matrix and F1-score.',
    ],
    finishLine: [
      'Explain how Logistic Regression uses the sigmoid function',
      'Train a Logistic Regression model on a dataset',
      'Interpret model coefficients',
      'Evaluate the model using precision, recall, and F1-score',
    ],
    quiz: [
      { question: 'What does the sigmoid function do?', answer: 'It maps any real number to a value between 0 and 1, representing the probability of the positive class.' },
      { question: 'How does Logistic Regression differ from linear regression?', answer: 'Linear regression predicts a continuous value directly. Logistic Regression wraps the linear output in a sigmoid to produce a probability for classification.' },
      { question: 'What does a positive coefficient mean in Logistic Regression?', answer: 'A positive coefficient means that as the feature value increases, the log-odds of the positive class increase, raising the predicted probability.' },
      { question: 'What is the decision boundary in Logistic Regression?', answer: 'It is the threshold (typically 0.5 probability) above which the model predicts the positive class. It is a linear boundary in feature space.' },
    ],
    reflection: ['What did I learn?', 'What am I still confused about?'],
    accent: 'coral',
  },
  {
    day: 8,
    dayLabel: 'DAY 08',
    date: 'AUG 29',
    dateLabel: 'THU',
    subject: 'Mixed Revision',
    topic: 'Full Review',
    duration: 55,
    difficulty: 'MEDIUM',
    priority: 'REVIEW',
    examRelevance: 'Final review before exam on Aug 30',
    flowStage: 'Test',
    flowStageDescription: 'Quiz + review + weak areas',
    learningGoal: 'Consolidate all topics and identify remaining weak areas before the exam.',
    whyToday: 'Tomorrow is your exam. This session ties everything together — quiz yourself, review weak spots, and go in confident.',
    learningObjective: 'By the end of this session you should have reviewed all subjects, identified any remaining weak areas, and built confidence for tomorrow\'s exam.',
    subtopics: [
      'Classification fundamentals review',
      'JDBC and Servlets quick recap',
      'Virtualization and cloud models',
      'Cryptography key concepts',
      'Model evaluation metrics',
      'Logistic Regression practical review',
    ],
    sessionBreakdown: [
      { label: 'Review weak areas', ratio: 0.3 },
      { label: 'Quiz yourself', ratio: 0.35 },
      { label: 'Practice problems', ratio: 0.2 },
      { label: 'Final review', ratio: 0.15 },
    ],
    activeLearningTasks: [
      'Take a self-quiz across all four subjects.',
      'List three topics you are still unsure about and review them.',
      'Re-solve one practice problem from each subject.',
      'Write a one-line summary of each subject from memory.',
    ],
    finishLine: [
      'Summarize each subject in one sentence',
      'Identify and review your three weakest topics',
      'Complete a mixed-subject quiz with 80% confidence',
      'Feel prepared for tomorrow\'s exam',
    ],
    quiz: [
      { question: 'Name the three servlet lifecycle methods.', answer: 'init(), service(), and destroy().' },
      { question: 'What is the F1-score formula?', answer: '2 × (precision × recall) / (precision + recall).' },
      { question: 'Which encryption type uses a public-private key pair?', answer: 'Asymmetric encryption (e.g., RSA).' },
      { question: 'What does the sigmoid function output?', answer: 'A probability value between 0 and 1.' },
      { question: 'What is the main advantage of containers over VMs?', answer: 'Containers are lighter and faster because they share the host OS kernel instead of running a full guest OS.' },
    ],
    reflection: ['What did I learn?', 'What am I still confused about?'],
    accent: 'neutral',
  },
]
