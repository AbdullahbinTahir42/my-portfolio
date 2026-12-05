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
    'I build computer vision systems for visual understanding, including fine-tuned deep learning models, medical imaging, and OCR. I also engineer agentic AI workflows, RAG pipelines, and the full-stack and backend services that bring them into production.'
};

export const skills = [
  {
    title: 'Computer Vision & Deep Learning',
    description: 'Visual understanding, deep learning, and fine-tuned vision models',
    icon: Eye,
    items: ['PyTorch', 'CNNs & Fine-Tuning', 'OCR & Document Vision', 'Visual Grounding', 'Medical Imaging']
  },
  {
    title: 'Agentic AI & LLM Systems',
    description: 'LLM orchestration, retrieval, tool use, and multimodal workflows',
    icon: Cpu,
    items: ['LangChain', 'LangGraph', 'CrewAI', 'RAG Pipelines', 'Tool-Using Agents', 'Voice/Multimodal Workflows']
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
    items: ['SQL', 'PostgreSQL', 'NumPy & Pandas', 'React', 'Modern Web UI']
  }
];

export const experience = [
  {
    role: 'AI & ML Engineer',
    company: 'Paklogics',
    date: 'Mar 2026 - Sep 2026',
    desc: 'Developed computer vision and model fine-tuning solutions, OCR document workflows, retrieval-augmented generation (RAG) pipelines, and FastAPI services for production AI systems.'
  },
  {
    role: 'ML Intern',
    company: 'Developer Hub Corporation',
    date: 'Jul 2025 - Sep 2025',
    desc: 'Built and evaluated machine learning models on real-world datasets across the end-to-end ML workflow.'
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
    date: '2023 – Present'
  }
];

export const projects = [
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
    desc: 'Built a visual OCR pipeline for parsing mathematical notation and scanned exam sheets alongside FastAPI services for structured exam generation and automated evaluation.',
    github: null,
    demo: null,
    tech: ['OCR', 'Computer Vision', 'FastAPI', 'AI APIs']
  },
  {
    title: 'RAGcraft (Document QA & Layout Evaluation)',
    category: 'Computer Vision & RAG',
    desc: 'Built a document question-answering comparison platform with a live web interface, focused on structured evaluation and visual layout awareness in document understanding.',
    github: null,
    demo: 'https://auto-rag-fyp.vercel.app/',
    tech: ['Document AI', 'RAG', 'Evaluation', 'React']
  },
  {
    title: 'Autonomous Voice AI Assistant',
    category: 'AI Project',
    desc: 'Engineered an autonomous voice AI assistant integrating local LLM inference, GPU-accelerated speech recognition (Whisper), neural TTS, and dynamic tools.',
    github: 'https://github.com/AbdullahbinTahir42/AIVoiceAutomationAgent',
    demo: null,
    tech: ['LangGraph', 'Whisper', 'FastAPI', 'Python']
  },
  {
    title: 'Llama 3.1 Fine-Tuning',
    category: 'AI / LLM',
    desc: 'Fine-tuned a Llama 3.1 8B model using Unsloth for structured roadmap generation and published the model weights to Hugging Face.',
    github: null,
    demo: 'https://huggingface.co/abdullahtahir',
    tech: ['Unsloth', 'LLaMA', 'Hugging Face']
  },
  {
    title: 'Autonomous AI Marketing Crew',
    category: 'AI Project',
    desc: 'Architected a multi-agent workflow that automates campaign planning, research, and execution steps with greater consistency and speed.',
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
    desc: 'Created a retrieval-first news analysis experience that helps users explore article collections and ask specific questions quickly.',
    github: 'https://github.com/AbdullahbinTahir42/EquityNewsSearchTool',
    demo: 'https://newsearchtool.streamlit.app/',
    tech: ['Gemini', 'FAISS', 'Streamlit']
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
    title: 'Prospect Automation',
    category: 'Automation',
    desc: 'Built an automation pipeline to identify target prospects and deliver personalized web pages at scale.',
    github: null,
    demo: null,
    tech: ['Clay', 'n8n', 'Supabase']
  },
  {
    title: 'HR Job Portal API',
    category: 'API / FastAPI',
    desc: 'Implemented a FastAPI backend for a remote job portal with secure endpoints and AI-assisted resume parsing capabilities.',
    github: 'https://github.com/AbdullahbinTahir42/remote_job',
    demo: null,
    tech: ['FastAPI', 'Gemini API', 'JWT']
  },
  {
    title: 'HR Job Portal Frontend',
    category: 'React',
    desc: 'Designed a responsive React interface with Tailwind styling and authentication flows built for a smooth user journey.',
    github: 'https://github.com/AbdullahbinTahir42/frontend',
    demo: null,
    tech: ['React', 'Tailwind', 'Auth']
  },
  {
    title: 'E-commerce Store API',
    category: 'API / FastAPI',
    desc: 'Built a complete e-commerce backend with cart management, order handling, and reliable API structure for growth.',
    github: 'https://github.com/AbdullahbinTahir42/loja_backend',
    demo: null,
    tech: ['FastAPI', 'PostgreSQL', 'Stripe']
  },
  {
    title: 'E-commerce Store Frontend',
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
    desc: 'Built a hardware monitoring system connecting an ESP32 microcontroller to a FastAPI backend and Supabase database using MQTT.',
    github: 'https://github.com/AbdullahbinTahir42/IOT_Project',
    demo: null,
    tech: ['ESP32', 'MQTT', 'FastAPI']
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