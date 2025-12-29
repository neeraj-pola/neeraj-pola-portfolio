"use client"

import { useState, useEffect } from "react"
import { NeuralLoading } from "@/components/neural-loading"
import { ProfilePicture } from "@/components/profile-picture"
import { SectionHeader } from "@/components/section-header"
import { CircuitBoardBackground } from "@/components/backgrounds/circuit-board-background"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ExternalLink, Brain, Database, BarChart3, Cpu } from "lucide-react"

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <NeuralLoading />
  }

  const skills = {
    "Machine Learning": [
      "Scikit-learn", "XGBoost", "LightGBM", "CatBoost",
      "Pandas", "NumPy", "Statsmodels", "Prophet", "ARIMA",
      "Recommendation Systems", "Feature Engineering", "Model Optimization"
    ],
    "Deep Learning": [
      "TensorFlow", "PyTorch", "Keras", "ResNet", "CNNs", "RNNs",
      "Transformers", "GANs", "BERT", "GPT", "Wav2Vec2",
      "NLTK", "SpaCy", "LangChain"
    ],
    "Data Engineering": [
      "Apache Spark", "Kafka", "Airflow", "ETL Pipelines", "Snowflake",
      "MongoDB", "MySQL", "BigQuery", "Data Warehousing"
    ],
    "Programming": [
      "Python", "R", "SQL", "JavaScript", "C", "Java", "C++", "CUDA"
    ],
    "Cloud & MLOps": [
      "AWS (Certified Cloud Practioner)", "GCP", "Docker", "Kubernetes", "FastAPI", "Render",
      "Git", "CI/CD", "MLflow", "Kubeflow", "DVC", "Weights & Biases",
      "RAG Pipelines"
    ],
    "Data Visualization & BI": [
      "Tableau", "Power BI", "Matplotlib", "Seaborn", "Plotly",
      "Dash", "Looker", "Interactive Dashboards", "Storytelling with Data"
    ],
    "Other Tools & Practices": [
      "Agile", "Prompt Engineering", "Experiment Tracking",
      "Version Control (Git/GitHub)"
    ]
  }

  const projects = [
    {
      title: "Automatic Speech Recognition (ASR) for Customized Language",
      description: "Wav2Vec2-based multilingual ASR system with modular fine-tuning pipelines to improve recognition for underrepresented languages",
      tech: ["Wav2Vec2", "PyTorch", "Hugging Face", "Python"],
      href: "https://github.com/neeraj-pola/Wav2Vec2-for-customized-language",
      type:'code'
    },
    {
      title: "MindMate – AI-Powered Mental Health Screening and Support",
      description: "End-to-end AI platform integrating RAG pipelines, TiDB vector database, and LLMs to deliver clinically validated assessments (PHQ-9, GAD-7) with contextual support",
      tech: ["LangChain", "TiDB", "OpenAI API", "Next.js", "FastAPI"],
      href: "#https://mind-mate-app.vercel.app/",
      type:'demo'
    },
    {
      title: "Surya Namaskar with Real-Time Feedback",
      description: "Computer vision system using MediaPipe to capture yoga poses in sequence, classify them, and provide instant corrective feedback with high accuracy",
      tech: ["MediaPipe", "OpenCV", "Python"],
      href: "https://github.com/neeraj-pola/suryanamaskar",
      type:'code'
    },
    {
      title: "Comparative Analysis of Algorithms in Discrete and Continuous Action Spaces",
      description: "Implemented and benchmarked multiple reinforcement learning algorithms (A3C, PPO, TD3, DDPG, DQN, DDQN) across environments like CartPole, LunarLander, MountainCar, Pendulum, and Atari to analyze performance trade-offs in discrete vs. continuous action spaces",
      tech: ["PyTorch", "OpenAI Gym", "NumPy", "Matplotlib"],
      href: "https://github.com/neeraj-pola/Comparative_Analysis_of_algorithms_in_discrete_and_continuous_action_spaces",
      type: "code"
    },
    {
      title: "Time Series Analysis and Prediction",
      description: "Performed feature engineering with seasonality, trends, and lags on time series data and trained models including Prophet and LSTM to select the best forecasting approach",
      tech: ["Prophet", "LSTM", "Python", "Pandas", "NumPy", "Matplotlib"],
      href: "https://github.com/neeraj-pola/Time-series-Analysis-and-Prediction",
      type: "code"
    },
    {
      title: "Time Table Generator Using Linear Programming",
      description: "Developed a flexible timetable generator using linear programming, improving throughput compared to genetic algorithm-based approaches by efficiently handling constraints like subjects, faculty, and class frequency",
      tech: ["Python", "PuLP (Linear Programming)", "Optimization"],
      href: "https://github.com/neeraj-pola/Time-Table-Generator",
      type: "code"
    }
  ]

  const experience = [
    {
      role: "Machine Learning Engineer",
      company: "Media Sales Plus Inc, Buffalo, NY",
      period: "Aug 2025 - Dec 2025",
      description: "As a capstone project, I got the opportunity to work with MSP",
      achievements: [
        "Architected and deployed a production-grade NLP system leveraging spaCy NER, rule-based supervision, regex pipelines, entity normalization, and linguistic feature engineering to convert unstructured text into high-fidelity structured outputs with full correction traceability.",
        "Built end-to-end data pipelines with automated validation, error detection, profanity screening, and relationship extraction, improving overall processing accuracy from ~95% to ~98% while enabling scalable analytics and downstream data consumption.",
        "Reduced manual processing time from ~60 minutes to 5 minutes per document (12× productivity gain) by automating editorial workflows and deployed the system as a Flask-based service on Azure App Service, ensuring reliability, scalability, and low-latency access in production."
      ]
    },
    {
      role: "Artificial Intelligence Intern",
      company: "Center for Artificial Intelligence and Robotics, DRDO",
      period: "Oct 2023 - Mar 2024",
      description: "Worked on improving multilingual speech recognition systems and supporting research initiatives",
      achievements: [
        "Improved multilingual speech models using Wav2Vec2, reducing Word Error Rate (WER) through fine-tuning",
        "Collaborated with senior researchers to design and implement methodologies from research papers",
        "Maintained structured reports for model evaluation and project status"
      ]
    },
    {
      role: "Data Analyst Intern",
      company: "Feynn Labs",
      period: "Mar 2023 - May 2023",
      description: "Designed predictive models and business intelligence dashboards to analyze customer behavior and growth trends",
      achievements: [
        "Developed predictive models with Python, SQL, and Scikit-learn for customer segmentation",
        "Created interactive dashboards in Tableau and Power BI for presenting KPIs to stakeholders",
        "Applied statistical tests for feature selection, improving model accuracy and insights reliability"
      ]
    },
    {
      role: "Senior Software Developer",
      company: "coding.Studio() [A club in undergrad]",
      period: "Aug 2022 - Mar 2024",
      description: "Developed and optimized full-stack applications while mentoring peers in software development best practices",
      achievements: [
        "Led development of scalable software modules used by students",
        "Guided peers in Python programming and project structuring",
        "Collaborated in team-based projects, enhancing problem-solving and coding practices, also participated in coding contests."
      ]
    },
    {
      role: "Machine Learning Engineer",
      company: "EpsilonPi [A club in undergrad]",
      period: "Aug 2022 - Oct 2023",
      description: "Worked on machine learning applications with focus on optimization and deep learning",
      achievements: [
        "Built ML models using TensorFlow and Pytorch",
        "Conducted knowledge-sharing sessions for peers on ML concepts",
        "Arranged contests and technical events as a club"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background neural-grid relative">
      <CircuitBoardBackground />

      {/* Header */}
      <header className="relative z-10 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <ProfilePicture />
              <div className="space-y-2">
                <h1 className="text-4xl font-bold text-primary font-mono glow-effect">
                  {"<"}Neeraj Kumar Pola{" />"}
                </h1>
                <p className="text-xl text-muted-foreground font-mono">{"// "}AI Engineerr</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" size="icon" className="glow-effect bg-transparent">
                <a href="https://github.com/neeraj-pola"><Github className="h-5 w-5" /></a>
              </Button>
              <Button variant="outline" size="icon" className="glow-effect bg-transparent">
                <a href="https://www.linkedin.com/in/neeraj-pola-381670247/"><Linkedin className="h-5 w-5" /></a>
              </Button>
              {/* <Button variant="outline" size="icon" className="glow-effect bg-transparent">
                <Mail className="h-5 w-5" />
              </Button> */}
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto p-8 space-y-16">
        {/* Summary */}
        <section>
          <SectionHeader title="Summary" subtitle="I am Neeraj Kumara Pola, an AI engineer with experience in multilingual speech recognition, 
          retrieval-augmented generation pipelines, and real-time pose estimation systems. Skilled in fine-tuning large models (Wav2Vec2, LLMs) 
          and deploying scalable ML solutions with PyTorch, TensorFlow, LangChain, and cloud platforms. Passionate about building robust, production-ready 
          AI systems that bridge research and real-world applications." />
          <Card className="floating">
            <CardContent className="p-6">
              <p className="text-lg leading-relaxed font-mono">
                {"> "}
                <span className="text-primary">const</span> Neeraj Kumar Pola = {"{"}
                <br />
                {"  "}passion: <span className="text-accent">"Building AI that transforms industries"</span>,
                <br />
                {"  "}expertise: [<span className="text-accent">"Machine Learning"</span>,{" "}
                <span className="text-accent">"Deep Learning"</span>, <span className="text-accent">"GenAI"</span>, <span className="text-accent">"Cloud"</span>, 
                <span className="text-accent">"Data Engineering"</span>,<span className="text-accent">"Data Analysis"</span>]
                <br />
                {"  "}experience: <span className="text-primary">3</span> +{" "}
                <span className="text-accent">" years"</span>,
                {/* <br />
                {"  "}impact: <span className="text-accent">"10M+ users served by deployed models"</span>
                <br /> */}
                {"}"};
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Interests */}
        <section>
          <SectionHeader title="Interests" subtitle="Core areas of expertise and research" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Brain, title: "Machine Learning", desc: "Advanced ML algorithms" },
              { icon: Cpu, title: "Deep Learning", desc: "Neural architectures" },
              { icon: Database, title: "Data Engineering", desc: "Scalable pipelines" },
              { icon: BarChart3, title: "Data Science", desc: "Statistical analysis" },
            ].map((interest, i) => (
              <div key={interest.title} className="hover-item">
                <Card className="floating" style={{ animationDelay: `${i * 0.2}s` }}>
                  <CardContent className="p-6 text-center">
                    <interest.icon className="h-12 w-12 text-primary mx-auto mb-4 neural-pulse" />
                    <h3 className="font-mono font-bold text-primary mb-2">{interest.title}</h3>
                    <p className="text-sm text-muted-foreground font-mono">{interest.desc}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <SectionHeader title="Skills" subtitle="Technical expertise and tools" />
          <div className="space-y-6">
            {Object.entries(skills).map(([category, skillList], i) => (
              <div key={category} className="hover-item">
                <Card className="floating" style={{ animationDelay: `${i * 0.1}s` }}>
                  <CardHeader>
                    <CardTitle className="text-primary font-mono">
                      {"// "}
                      {category.toLowerCase().replace(" ", "_")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <Badge key={skill} variant="secondary" className="font-mono hover-badge">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section>
          <SectionHeader title="Experience" subtitle="Professional journey in AI and ML" />
          <div className="space-y-6">
            {experience.map((exp, i) => (
              <div key={exp.company} className="hover-item">
                <Card className="floating" style={{ animationDelay: `${i * 0.2}s` }}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-primary font-mono">{exp.role}</CardTitle>
                        <p className="text-accent font-mono">{exp.company}</p>
                      </div>
                      <Badge variant="outline" className="font-mono">
                        {exp.period}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 font-mono">{exp.description}</p>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, j) => (
                        <li key={j} className="flex items-center gap-2 font-mono text-sm">
                          <div className="w-1 h-1 bg-primary rounded-full neural-pulse" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <SectionHeader title="Projects" subtitle="Featured AI and ML projects" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div key={project.title} className="hover-item">
                <Card className="floating" style={{ animationDelay: `${i * 0.2}s` }}>
                  <CardHeader>
                    <CardTitle className="text-primary font-mono text-lg">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 font-mono text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs font-mono">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                    <a href={project.href}>
                      <Button variant="outline" size="sm" className="font-mono bg-transparent">
                        <Github className="h-4 w-4 mr-2" />
                        {project.type}
                      </Button>
                      </a>
                      {/* <Button variant="outline" size="sm" className="font-mono bg-transparent">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
                      </Button> */}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <SectionHeader title="Education" subtitle="Academic background and learning journey" />
          <div className="space-y-6">
            <div className="hover-item">
              <Card className="floating">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="font-mono font-bold text-primary text-lg">M.S. Artificial Intelligence</h3>
                    <p className="text-accent font-mono">University at Buffalo, SUNY</p>
                    <p className="text-muted-foreground font-mono text-sm">
                      Course Work: Machine Learning, Computer Vision, Data Intensive Computing, Reinforcement Learning, DL, Algorithms.
                    </p>
                    <p className="text-muted-foreground font-mono text-sm">
                      CGPA: 3.4/4
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h3 className="font-mono font-bold text-primary text-lg">Bachelor of technology,  CSE-AIML</h3>
                    <p className="text-accent font-mono">Vignana Bharathi Institute of Technoly</p>
                    <p className="text-muted-foreground font-mono text-sm">
                    CGPA: 8.45/10
                    </p>
                    
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section>
          <SectionHeader title="Blogs" subtitle="Technical writings " />
          <div className="space-y-6">
            {[
              {
                title: "Contextual Temporal Classification (CTC)",
                description: "Deep dive into CTC ALgorithm from basics to the core usage of it in sequence based problems",
                readTime: "15 min read",
                tags: ["Automatic Speech Recognition", "Viterbi algorithm", "Expectations"],
                href: 'https://neeraj-pola.github.io/CTC/'
              },
              
            ].map((blog, i) => (
              <div key={blog.title} className="hover-item">
                <Card className="floating" style={{ animationDelay: `${i * 0.1}s` }}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-primary font-mono text-lg hover:text-accent transition-colors cursor-pointer">
                          {blog.title}
                        </CardTitle>
                        <p className="text-muted-foreground font-mono text-sm mt-2">{blog.description}</p>
                      </div>
                      <a href={blog.href}><ExternalLink className="h-5 w-5 text-primary hover:text-accent transition-colors cursor-pointer ml-4" /></a>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {blog.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs font-mono hover-badge">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-muted-foreground font-mono text-xs">
                        • {blog.readTime}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            {[
              {
                title: "Retrieval-Augmented Generation",
                description: "Deep dive into the working of RAGs and their need along with a code-along to get you ready",
                readTime: "12 min read",
                tags: ["RAG", "Artificial Intelligence", "Architecture"],
                href: 'https://neeraj-pola.github.io/RAG/'
              },
              
            ].map((blog, i) => (
              <div key={blog.title} className="hover-item">
                <Card className="floating" style={{ animationDelay: `${i * 0.1}s` }}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-primary font-mono text-lg hover:text-accent transition-colors cursor-pointer">
                          {blog.title}
                        </CardTitle>
                        <p className="text-muted-foreground font-mono text-sm mt-2">{blog.description}</p>
                      </div>
                      <a href={blog.href}><ExternalLink className="h-5 w-5 text-primary hover:text-accent transition-colors cursor-pointer ml-4" /></a>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {blog.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs font-mono hover-badge">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-muted-foreground font-mono text-xs">
                        • {blog.readTime}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section>
          <SectionHeader title="Certification" subtitle="Professional credentials and continuous learning" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: "AWS Certified Cloud Practitioner",
                issuer: "Amazon Web Services",
                date: "2025",
                skills: ["AWS SageMaker", "Model Deployment", "MLOps"],
                href: 'https://www.credly.com/badges/a18217dc-ced8-49eb-9d16-747482c77a89/public_url'
              },
            ].map((cert, i) => (
              <div key={cert.name} className="hover-item">
                <Card className="floating" style={{ animationDelay: `${i * 0.1}s` }}>
                  <CardHeader>
                    <CardTitle className="text-primary font-mono text-lg">{cert.name}</CardTitle>
                    <p className="text-accent font-mono">{cert.issuer}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground font-mono text-sm">Issued: {cert.date}</span>
                        <a href={cert.href}><ExternalLink className="h-5 w-5 text-primary hover:text-accent transition-colors cursor-pointer ml-4" /></a>
                        {/* <Badge variant="outline" className="font-mono text-xs">
                          ID: {cert.credentialId}
                        </Badge> */}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs font-mono">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="Publication" subtitle="Research work" />
          <div className="space-y-6">
            {[
              {
                title: "Surya Namaskar with Real-Time Feedback using MediaPipe",
                description: "Published in the Journal of Emerging Technologies and Innovative Research (JETIR), Volume 11 Issue 4.",
                category: "Research",
                date: "April 2024",
                impact: "Impact factor of 7.95 (Google Scholar)",
                href: 'https://www.jetir.org/view?paper=JETIR2404467'
              },
            ].map((achievement, i) => (
              <div key={achievement.title} className="hover-item">
                <Card className="floating" style={{ animationDelay: `${i * 0.1}s` }}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-primary font-mono text-lg">{achievement.title}</CardTitle>
                        <p className="text-muted-foreground font-mono text-sm mt-2">{achievement.description}</p>
                      </div>
                      <Badge variant="outline" className="font-mono hover-badge">
                        {achievement.category}
                        <a href={achievement.href}><ExternalLink className="h-5 w-5 text-primary hover:text-accent transition-colors cursor-pointer ml-4" /></a>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <span className="text-accent font-mono text-sm">{achievement.impact}</span>
                      <span className="text-muted-foreground font-mono text-xs">{achievement.date}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Hobbies */}
        <section>
          <SectionHeader title="Hobbies" subtitle="Life beyond algorithms and data" />
          <Card className="floating">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                {[
                  { emoji: "🎥", title: "Love to watch movies and series"},
                  { emoji: "🏏", title: "Cricket fanatic" },
                  { emoji: "📚", title: "Passionate about exploring human history through books such as Sapiens."},
                ].map((hobby, i) => (
                  <div key={hobby.title} className="space-y-2 hover-item">
                    <div className="text-4xl neural-pulse" style={{ animationDelay: `${i * 0.3}s` }}>
                      {hobby.emoji}
                    </div>
                    <h3 className="font-mono font-bold text-primary">{hobby.title}</h3>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-8 mt-16 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground font-mono text-sm mt-2">{"© 2025 Neeraj Kumar Pola. All rights reserved."}</p>
        </div>
      </footer>
    </div>
  )
}
