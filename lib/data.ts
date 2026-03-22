import { IProject } from '@/types';

export const GENERAL_INFO = {
    name: 'Venkata Ramya Vardineni',
    email: 'venkataramyavardineni19@gmail.com',
    location: 'Round Rock, TX',
    phone: '+1 (936) 400-0896',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Venkata, I am reaching out to you because...',
    profileImg: '/profile_image.png',
};

export const SOCIAL_LINKS = [
    { name: 'linkedin', url: 'https://www.linkedin.com/in/ramya1903/' },
];

export interface ISkill {
    name: string;
    icon?: string;
}

export const MY_STACK: Record<string, ISkill[]> = {
    aiml: [
        { name: 'Python' },
        { name: 'Scikit-learn' },
        { name: 'TensorFlow' },
        { name: 'PyTorch' },
        { name: 'Hugging Face' },
        { name: 'NumPy' },
        { name: 'Pandas' },
    ],
    genai: [
        { name: 'GPT' },
        { name: 'LLaMA' },
        { name: 'LangChain' },
        { name: 'LlamaIndex' },
        { name: 'RAG' },
    ],
    mlops: [
        { name: 'MLflow' },
        { name: 'Kubeflow' },
        { name: 'CI/CD' },
        { name: 'FastAPI' },
    ],
    cloud: [
        { name: 'AWS SageMaker', icon: '/logo/aws.png' },
        { name: 'Azure ML' },
        { name: 'GCP Vertex AI' },
    ],
    data: [
        { name: 'Apache Spark' },
        { name: 'Kafka' },
        { name: 'FAISS' },
        { name: 'Pinecone' },
        { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
    ],
    tools: [
        { name: 'Docker', icon: '/logo/docker.svg' },
        { name: 'Kubernetes' },
        { name: 'Terraform' },
        { name: 'Git', icon: '/logo/git.png' },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Enterprise GenAI RAG System',
        slug: 'enterprise-genai-rag',
        techStack: [
            'GPT',
            'LLaMA',
            'RAG',
            'FAISS',
            'Pinecone',
            'Apache Spark',
            'FastAPI',
            'Docker',
            'Kubernetes',
        ],
        thumbnail: '/projects/thumbnail/rag_system.png',
        longThumbnail: '/projects/thumbnail/rag_system.png',
        images: ['/projects/thumbnail/rag_system.png'],
        year: 2024,
        description: `
        Built a context-aware question answering system by integrating GPT and LLaMA with enterprise data using RAG pipelines on FAISS and Pinecone, resulting in improved retrieval accuracy and enabled faster access to internal knowledge. <br/><br/>
        Key Features:<br/>
        <ul>
            <li>🚀 Intelligent Retrieval: Context-aware QA system using RAG.</li>
            <li>📊 Scalable Ingestion: Data pipelines using Apache Spark and ETL workflows.</li>
            <li>⚡ Production-Ready: Deployed via FastAPI, Docker, and Kubernetes.</li>
        </ul>
        `,
        role: `
        AI/ML Engineer <br/>
        <ul>
            <li>Integrated LLMs with healthcare knowledge bases.</li>
            <li>Built scalable ML pipelines for data processing.</li>
            <li>Implemented MLOps for experiment tracking and monitoring.</li>
        </ul>
        `,
    },
    {
        title: 'Autism Detection using Deep Learning',
        slug: 'autism-detection',
        techStack: [
            'TensorFlow',
            'PyTorch',
            'OpenCV',
            'Scikit-learn',
            'NumPy',
            'Pandas',
        ],
        thumbnail: '/projects/thumbnail/autism_detection.png',
        longThumbnail: '/projects/thumbnail/autism_detection.png',
        images: ['/projects/thumbnail/autism_detection.png'],
        year: 2023,
        description: `
        Developed a deep learning model using TensorFlow and PyTorch to analyze facial image data with engineered features, which achieved 84.6% accuracy in early ASD detection. <br/><br/>
        Key Achievements:<br/>
        <ul>
            <li>🧠 High Accuracy: 84.6% accuracy in early detection of ASD.</li>
            <li>🛠️ Robust Preprocessing: Standardized image datasets for high quality.</li>
            <li>📈 Comprehensive Evaluation: Used metrics like precision, recall, and F1-score.</li>
        </ul>
        `,
        role: `
        AI/ML Researcher <br/>
        <ul>
            <li>Designed and trained deep learning models.</li>
            <li>Optimized data preprocessing workflows.</li>
            <li>Evaluated models for clinical reliable performance.</li>
        </ul>
        `,
    },
    {
        title: 'Real-Time Human Pose Detection',
        slug: 'pose-detection',
        techStack: [
            'Python',
            'Scikit-learn',
            'MediaPipe',
            'OpenCV',
            'Matplotlib',
            'Seaborn',
        ],
        thumbnail: '/projects/thumbnail/pose_detection.png',
        longThumbnail: '/projects/thumbnail/pose_detection.png',
        images: ['/projects/thumbnail/pose_detection.png'],
        year: 2023,
        description: `
        Built a real-time pose classification pipeline using Python and Scikit-learn with feature extraction from structured pose data, which achieved 92% F1-score for multiple human activity classes. <br/><br/>
        Key Features:<br/>
        <ul>
            <li>⚡ Real-Time Performance: Optimized for low-latency activity tracking.</li>
            <li>🎯 High Precision: Achieved a 92% F1-score across activity classes.</li>
            <li>📉 Data Visualization: Used Matplotlib and Seaborn for trend analysis.</li>
        </ul>
        `,
        role: `
        ML Engineer <br/>
        <ul>
            <li>Developed feature extraction logic for pose data.</li>
            <li>Performed hyperparameter tuning and cross-validation.</li>
            <li>Implemented real-time classification interface.</li>
        </ul>
        `,
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'AI/ML Engineer',
        company: 'Gainwell Technologies',
        duration: 'Jan 2024 - Present',
    },
    {
        title: 'Graduate Teaching Assistant',
        company: 'Sam Houston State University',
        duration: 'Aug 2022 - Dec 2023',
    },
    {
        title: 'AI/ML Engineer',
        company: 'Agile Solutions',
        duration: 'May 2021 - Jul 2022',
    },
];
