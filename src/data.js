import { Cpu, Database, Server, Eye } from 'lucide-react';

export const personalDetails = {
  name: 'Abdullah Tahir',
  role: 'Computer Vision & AI Engineer',
  email: 'abdullahtahir4200@gmail.com',
  phone: '+923045972323',
  linkedin: 'https://www.linkedin.com/in/abdullahbintahirsuleman/',
  github: 'https://github.com/AbdullahbinTahir42',
  huggingface: 'https://huggingface.co/abdullahtahir',
  portfolio: 'https://abdullahbintahir.vercel.app',
  about:
    'I build computer vision systems with a focus on edge deployment, understanding how compressed vision models fail, and whether those failures can be anticipated, with robotics as a longer-term direction. I also engineer fine-tuned deep learning models, RAG pipelines, agentic AI workflows, and the FastAPI and full-stack services that bring them into production.'
};

export const skills = [
  {
    title: 'Computer Vision & Edge AI',
    description: 'Object detection, model compression, failure analysis, and visual understanding',
    icon: Eye,
    items: [
      'PyTorch',
      'YOLO11 (Ultralytics)',
      'ONNX & ONNX Runtime',
      'pycocotools',
      'OpenCV',
      'Quantization & Failure Analysis',
      'Medical Imaging',
      'OCR Pipelines'
    ]
  },
  {
    title: 'Agentic AI & LLM Systems',
    description: 'LLM orchestration, retrieval, fine-tuning, and multimodal workflows',
    icon: Cpu,
    items: ['LangChain', 'LangGraph', 'CrewAI', 'RAG Pipelines', 'Unsloth (Llama 3.1)', 'Tool-Using Agents', 'Voice/Multimodal Workflows']
  },
  {
    title: 'Backend & API Engineering',
    description: 'Reliable services, API design, and system integration',
    icon: Server,
    items: ['Python', 'FastAPI', 'Django', 'REST APIs', 'System Integration']
  },
  {
    title: 'Data & Frontend Engineering',
    description: 'Data workflows, relational storage, and modern web interfaces',
    icon: Database,
    items: ['SQL', 'PostgreSQL', 'NumPy & Pandas', 'React', 'Next.js', 'Tailwind CSS']
  }
];

export const experience = [
  {
    role: 'AI & ML Engineer',
    company: 'Paklogics',
    date: 'Mar 2026 - Sep 2026',
    desc: 'Developed AI APIs for an A/O Levels exam-preparation platform (paper generation, automated evaluation, mathematics OCR, and exam chatbot), agentic AI systems, RAG pipelines, and data preparation for a supermarket security system.'
  },
  {
    role: 'ML Intern',
    company: 'Developer Hub Corporation',
    date: 'Jul 2025 - Sep 2025',
    desc: 'Built and evaluated machine learning models on real-world datasets using scikit-learn across the end-to-end ML workflow.'
  },
  {
    role: 'Backend Developer',
    company: 'DK Recruitment',
    date: 'Feb 2025 – Aug 2025',
    desc: 'Delivered scalable web backends and REST APIs using Django and FastAPI, supporting clean application integrations.'
  }
];

export const education = [
  {
    degree: 'BS Artificial Intelligence',
    school: 'National Textile University, Faisalabad',
    date: '2023 – Expected 2027'
  }
];

export const projects = [
  {
    title: 'Edge Object Detection: Compression Benchmark & Failure Analysis',
    category: 'Computer Vision',
    desc: 'Fine-tuned YOLO11n on VisDrone aerial imagery, exported to ONNX, and benchmarked FP32 at 640px vs 416px on CPU (57.8 ms vs 19.2 ms median latency; mAP50-95 0.145 vs 0.091). Analysed uneven accuracy loss across object sizes—losing ~53% of small objects vs ~5% of large ones—and documented an INT8 quantization failure (mAP 0) as part of ongoing edge-AI failure analysis research.',
    github: 'https://github.com/AbdullahbinTahir42/visdrone-edge-compression-failure-analysis',
    demo: null,
    tech: ['YOLO11n', 'PyTorch', 'ONNX Runtime', 'pycocotools', 'VisDrone']
  },
  {
    title: 'Breast Cancer Detection (ResNet50)',
    category: 'Computer Vision',
    desc: 'Fine-tuned a pretrained ResNet50 model on the King Abdulaziz University mammography dataset for three-category classification, achieving 84.5% accuracy, 0.97 ROC-AUC, and 83.6% recall across 5-fold cross-validation.',
    github: 'https://github.com/AbdullahbinTahir42/Mammographic_using_ResNet50',
    demo: null,
    tech: ['PyTorch', 'ResNet50', 'Medical Imaging', 'Computer Vision']
  },
  {
    title: 'Mathematics OCR & Exam Evaluation Platform',
    category: 'Computer Vision',
    desc: 'Built a visual OCR pipeline for parsing mathematical notation and scanned exam sheets alongside FastAPI services for structured exam generation, automated evaluation, and an exam preparation chatbot.',
    github: 'https://github.com/AbdullahbinTahir42/cambridge-ai-preparation-api',
    demo: null,
    tech: ['OCR', 'Computer Vision', 'FastAPI', 'AI APIs']
  },
  {
    title: 'RAGcraft (Final-Year Project)',
    category: 'RAG & Evaluation',
    desc: 'Evaluation-driven platform for benchmarking and comparing document QA pipeline configurations on organisational documents. Features versioned PDF/DOCX/TXT ingestion, frozen benchmark sets, MiniLM (ONNX Runtime) vs BM25 retrieval, and Hit Rate@5 evaluation. Live demo includes simulated previews for upcoming generation features.',
    github: null,
    demo: 'https://auto-rag-fyp.vercel.app/',
    tech: ['FastAPI', 'PostgreSQL', 'ONNX Runtime', 'BM25', 'React', 'TypeScript']
  },
  {
    title: 'J.A.R.V.I.S Voice AI Assistant',
    category: 'AI Project',
    desc: 'Autonomous voice AI assistant integrating local Mistral inference via Ollama, GPU-accelerated faster-whisper STT, edge-tts neural voice, Tavily web search, SQLite task memory, and a live web dashboard coordinated with LangGraph.',
    github: 'https://github.com/AbdullahbinTahir42/AIVoiceAutomationAgent',
    demo: null,
    tech: ['LangGraph', 'faster-whisper', 'Ollama', 'FastAPI', 'SQLite']
  },
  {
    title: 'Llama 3.1 Fine-Tuning',
    category: 'AI / LLM',
    desc: 'Fine-tuned a Llama 3.1 8B model using Unsloth for structured roadmap generation and published the model weights to Hugging Face.',
    github: 'https://huggingface.co/abdullahtahir',
    demo: null,
    tech: ['Unsloth', 'Llama 3.1 8B', 'Hugging Face']
  },
  {
    title: 'Autonomous AI Marketing Crew',
    category: 'AI Project',
    desc: 'Architected a multi-agent workflow that researches topics, develops content strategies, drafts SEO-oriented posts, and automates campaign planning using CrewAI.',
    github: 'https://github.com/AbdullahbinTahir42/crew_ai/tree/master/markinting-crew',
    demo: null,
    tech: ['CrewAI', 'Python', 'AI Agents']
  },
  {
    title: 'AI Portfolio Assistant',
    category: 'AI Project',
    desc: 'Built a conversational assistant that answers portfolio questions using retrieval-based prompting and structured knowledge.',
    github: 'https://github.com/AbdullahbinTahir42/my_Ai',
    demo: '/chat',
    tech: ['LangChain', 'RAG', 'React']
  },
  {
    title: 'AI News Analysis Tool',
    category: 'AI Project',
    desc: 'Created a retrieval-first news analysis experience that helps users explore article collections via URLs and ask specific questions quickly.',
    github: 'https://github.com/AbdullahbinTahir42/EquityNewsSearchTool',
    demo: 'https://newsearchtool.streamlit.app/',
    tech: ['Gemini', 'FAISS', 'Streamlit', 'RAG']
  },
  {
    title: 'Resume Analyzer',
    category: 'AI / Machine Learning',
    desc: 'Developed an NLP-driven workflow utilizing a Decision Tree Classifier and tokenization to extract resume insights and support structured hiring-fit analysis.',
    github: 'https://github.com/AbdullahbinTahir42/3rd-Semester-project',
    demo: null,
    tech: ['NLP', 'Python', 'Scikit-learn']
  },
  {
    title: 'Heart Disease Prediction',
    category: 'AI / Machine Learning',
    desc: 'Built and compared Logistic Regression and Decision Tree classification models for medical heart disease prediction using scikit-learn.',
    github: null,
    demo: null,
    tech: ['Python', 'Scikit-learn', 'Machine Learning']
  },
  {
    title: 'Real Estate & Stock Prediction',
    category: 'AI / Machine Learning',
    desc: 'Developed regression-based predictive models for real estate value estimation and stock market forecasting.',
    github: null,
    demo: null,
    tech: ['Python', 'Regression', 'Machine Learning']
  },
  {
    title: 'Prospect Automation',
    category: 'Automation',
    desc: 'Built an automation pipeline to identify target prospects and deliver personalized web pages at scale.',
    github: null,
    demo: null,
    tech: ['Clay', 'n8n', 'Supabase']
  },
  {
    title: 'HR Job Portal API (Growvy)',
    category: 'API / FastAPI',
    desc: 'Implemented a FastAPI backend for a remote job portal with secure JWT endpoints and AI-assisted resume parsing capabilities.',
    github: 'https://github.com/AbdullahbinTahir42/remote_job',
    demo: null,
    tech: ['FastAPI', 'Gemini API', 'JWT']
  },
  {
    title: 'HR Job Portal Frontend (Growvy)',
    category: 'React',
    desc: 'Designed a responsive React interface with Tailwind styling and authentication flows built for a smooth user journey.',
    github: 'https://github.com/AbdullahbinTahir42/frontend',
    demo: null,
    tech: ['React', 'Tailwind', 'Auth']
  },
  {
    title: 'E-commerce Store API (Loja Store)',
    category: 'API / FastAPI',
    desc: 'Built a complete e-commerce backend with cart management, order handling, and reliable API structure for growth.',
    github: 'https://github.com/AbdullahbinTahir42/loja_backend',
    demo: null,
    tech: ['FastAPI', 'PostgreSQL', 'Stripe']
  },
  {
    title: 'E-commerce Store Frontend (Loja Store)',
    category: 'React',
    desc: 'Created a modern storefront experience with React and Redux, combining strong UX details with production-ready UI structure.',
    github: 'https://github.com/AbdullahbinTahir42/loja_frontend',
    demo: null,
    tech: ['React', 'Redux', 'Tailwind']
  },
  {
    title: 'Inventory Management System',
    category: 'API / FastAPI',
    desc: 'Delivered a FastAPI inventory platform for product tracking, CRUD workflows, and dependable backend operations.',
    github: 'https://github.com/AbdullahbinTahir42/inventory_system_FastAPI',
    demo: null,
    tech: ['FastAPI', 'SQLAlchemy', 'SQLite']
  },
  {
    title: 'IoT Monitoring System',
    category: 'IoT / Full-Stack',
    desc: 'Built a hardware monitoring system connecting an ESP32 microcontroller to a FastAPI backend and Supabase database using MQTT and Node-RED.',
    github: 'https://github.com/AbdullahbinTahir42/IOT_Project',
    demo: null,
    tech: ['ESP32', 'MQTT', 'Node-RED', 'FastAPI', 'Supabase']
  },
  {
    title: 'Automated Traffic Light System',
    category: 'Embedded / C++',
    desc: 'Rule-based Digital Logic Design project programmed in C++ using an LDR light sensor and motion sensor to dynamically adjust traffic light brightness based on ambient darkness and approaching objects.',
    github: null,
    demo: null,
    tech: ['C++', 'LDR Sensor', 'Motion Sensor', 'Embedded']
  },
  {
    title: 'Online Study App',
    category: 'Web App',
    desc: 'Built a Django-based study platform where learners can create topic-focused rooms and collaborate around shared goals.',
    github: 'https://github.com/AbdullahbinTahir42/studyapp',
    demo: null,
    tech: ['Django', 'Python', 'Web']
  },
  {
    title: 'Space Invader Game',
    category: 'Game Dev',
    desc: 'Designed a polished 2D arcade experience in Python with object-oriented gameplay systems and responsive controls.',
    github: 'https://github.com/AbdullahbinTahir42/SpaceInvader',
    demo: null,
    tech: ['Python', 'Pygame', 'OOP']
  },
  {
    title: 'Candy Crush Clone',
    category: 'C++',
    desc: 'Created a lightweight match-three prototype in C++ focused on game logic, state flow, and interactive design.',
    github: 'https://github.com/AbdullahbinTahir42/First-Semester',
    demo: null,
    tech: ['C++', 'Logic', 'Game Dev']
  },
  {
    title: 'Finance Tracker',
    category: 'Python',
    desc: 'Built a personal finance tracker that logs transactions and turns raw activity into clear visual summaries.',
    github: 'https://github.com/AbdullahbinTahir42/LearnPython',
    demo: null,
    tech: ['Python', 'Matplotlib', 'Pandas']
  }
];