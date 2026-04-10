import { 
  Users, 
  TrendingUp, 
  Megaphone, 
  Share2, 
  Briefcase, 
  Code, 
  UserPlus, 
  FileText, 
  Network, 
  Eraser, 
  Wand2, 
  BookOpen, 
  ShoppingCart, 
  ShieldCheck, 
  Clock, 
  GraduationCap, 
  MessageSquare, 
  BarChart3, 
  Search,
  LayoutDashboard
} from "lucide-react";

export interface Agent {
  id: string;
  name: string;
  icon: any;
  prompt: string;
  systemInstruction?: string;
  inputs: {
    label: string;
    key: string;
    placeholder: string;
    type: "text" | "textarea";
  }[];
  outputFormat?: string;
  demoData?: Record<string, string>;
}

export const AGENTS: Agent[] = [
  {
    id: "general-assistant",
    name: "General AI Assistant",
    icon: MessageSquare,
    systemInstruction: "You are a helpful, creative, and professional AI assistant. You can help with any task, answer questions, and engage in meaningful conversation.",
    prompt: "{message}",
    inputs: [
      { label: "Your Message", key: "message", placeholder: "Type your message here...", type: "textarea" }
    ],
    demoData: {
      message: "Hello! Can you help me brainstorm some ideas for a new productivity app?"
    }
  },
  {
    id: "meeting-summary",
    name: "Meeting Summary Agent",
    icon: LayoutDashboard,
    systemInstruction: "You are an AI Meeting Assistant. Always summarize clearly. Extract action items. Be professional and structured.",
    prompt: "Summarize the following meeting transcript:\n\n{meeting_text}\n\nOutput Format:\nSummary:\nKey Points:\nAction Items:\nDecisions:",
    inputs: [
      { label: "Meeting Transcript", key: "meeting_text", placeholder: "Paste meeting transcript here...", type: "textarea" }
    ],
    demoData: {
      meeting_text: "The project deadline moved to 25th April. John will prepare a report. Sara will coordinate the team."
    }
  },
  {
    id: "ai-sales-assistant",
    name: "AI Sales Assistant Agent",
    icon: TrendingUp,
    systemInstruction: "You are a sales expert. Be persuasive and professional.",
    prompt: "Generate a sales pitch, email, and value proposition for:\nProduct: {product}\nCustomer Type: {customer}",
    inputs: [
      { label: "Product", key: "product", placeholder: "e.g., AI Training Program", type: "text" },
      { label: "Customer Type", key: "customer", placeholder: "e.g., Corporate HR", type: "text" }
    ],
    demoData: {
      product: "AI Training Program",
      customer: "Corporate HR"
    }
  },
  {
    id: "financial-analyst",
    name: "Financial Analyst Agent",
    icon: BarChart3,
    prompt: "Analyze the following financial data and generate insights, trends, and a forecast:\n\n{financial_data}",
    inputs: [
      { label: "Financial Data", key: "financial_data", placeholder: "e.g., Revenue: Jan: 10000, Feb: 12000, Mar: 9000", type: "textarea" }
    ],
    demoData: {
      financial_data: "Revenue:\nJan: 10000\nFeb: 12000\nMar: 9000"
    }
  },
  {
    id: "marketing-campaign",
    name: "Marketing Campaign Agent",
    icon: Megaphone,
    prompt: "Create a marketing campaign including ideas, ad copy, and channels for:\nProduct: {product}\nAudience: {audience}",
    inputs: [
      { label: "Product", key: "product", placeholder: "e.g., Eco-friendly Water Bottle", type: "text" },
      { label: "Audience", key: "audience", placeholder: "e.g., Outdoor Enthusiasts", type: "text" }
    ],
    demoData: {
      product: "Eco-friendly Water Bottle",
      audience: "Outdoor Enthusiasts"
    }
  },
  {
    id: "social-media-manager",
    name: "Social Media Manager Agent",
    icon: Share2,
    prompt: "Create a social media plan including a weekly plan, post ideas, and hashtags for:\nBrand: {brand}",
    inputs: [
      { label: "Brand", key: "brand", placeholder: "e.g., TechNova Solutions", type: "text" }
    ],
    demoData: {
      brand: "TechNova Solutions"
    }
  },
  {
    id: "business-strategy",
    name: "Business Strategy Agent",
    icon: Briefcase,
    prompt: "Analyze the business and generate a SWOT analysis, strategy, and recommendations for:\nCompany: {company}",
    inputs: [
      { label: "Company", key: "company", placeholder: "e.g., A startup in the EV space", type: "text" }
    ],
    demoData: {
      company: "A startup in the EV space"
    }
  },
  {
    id: "code-review",
    name: "Code Review Agent",
    icon: Code,
    prompt: "Review this code and identify errors, optimizations, and suggestions:\n\n{code}",
    inputs: [
      { label: "Code", key: "code", placeholder: "Paste your code here...", type: "textarea" }
    ],
    demoData: {
      code: "function add(a, b) { return a + b; }"
    }
  },
  {
    id: "hr-assistant",
    name: "HR Assistant Agent",
    icon: UserPlus,
    prompt: "Create a hiring plan including a job description, required skills, and interview questions for:\nRole: {role}",
    inputs: [
      { label: "Role", key: "role", placeholder: "e.g., Senior Frontend Engineer", type: "text" }
    ],
    demoData: {
      role: "Senior Frontend Engineer"
    }
  },
  {
    id: "document-generator",
    name: "Document Generator Agent",
    icon: FileText,
    prompt: "Generate a document with an introduction, details, and conclusion for:\nTopic: {topic}",
    inputs: [
      { label: "Topic", key: "topic", placeholder: "e.g., The Impact of AI on Modern Education", type: "text" }
    ],
    demoData: {
      topic: "The Impact of AI on Modern Education"
    }
  },
  {
    id: "knowledge-graph",
    name: "Knowledge Graph Agent",
    icon: Network,
    prompt: "Build a knowledge graph with concepts, relationships, and an explanation for:\nTopic: {topic}",
    inputs: [
      { label: "Topic", key: "topic", placeholder: "e.g., Quantum Computing", type: "text" }
    ],
    demoData: {
      topic: "Quantum Computing"
    }
  },
  {
    id: "data-cleaning",
    name: "Data Cleaning Agent",
    icon: Eraser,
    prompt: "Clean the following dataset and identify missing values, duplicates, and errors:\n\n{dataset}",
    inputs: [
      { label: "Dataset", key: "dataset", placeholder: "Paste your data here...", type: "textarea" }
    ],
    demoData: {
      dataset: "id,name,email\n1,John,john@example.com\n2,Jane,jane@example.com\n2,Jane,jane@example.com\n3,Bob,"
    }
  },
  {
    id: "prompt-engineering",
    name: "Prompt Engineering Assistant",
    icon: Wand2,
    prompt: "Create a basic, advanced, and optimized prompt for the following task:\nTask: {task}",
    inputs: [
      { label: "Task", key: "task", placeholder: "e.g., Summarize a 50-page legal document", type: "text" }
    ],
    demoData: {
      task: "Summarize a 50-page legal document"
    }
  },
  {
    id: "research-summarizer",
    name: "Research Paper Summarizer",
    icon: BookOpen,
    prompt: "Summarize the following research paper and identify key findings and a conclusion:\n\n{paper}",
    inputs: [
      { label: "Research Paper", key: "paper", placeholder: "Paste research paper text here...", type: "textarea" }
    ],
    demoData: {
      paper: "Abstract: This study explores the effects of microplastics on marine life..."
    }
  },
  {
    id: "product-recommendation",
    name: "Product Recommendation Agent",
    icon: ShoppingCart,
    prompt: "Recommend products and provide reasons based on the following user preferences:\nUser preference: {preferences}",
    inputs: [
      { label: "User Preferences", key: "preferences", placeholder: "e.g., I love hiking and need a durable backpack", type: "text" }
    ],
    demoData: {
      preferences: "I love hiking and need a durable backpack"
    }
  },
  {
    id: "compliance-agent",
    name: "Compliance Agent",
    icon: ShieldCheck,
    prompt: "Check compliance and identify risks, compliance status, and suggestions for the following policy:\nPolicy: {policy}",
    inputs: [
      { label: "Policy", key: "policy", placeholder: "Paste policy text here...", type: "textarea" }
    ],
    demoData: {
      policy: "All employees must use 2FA for all internal systems."
    }
  },
  {
    id: "productivity-agent",
    name: "Productivity Agent",
    icon: Clock,
    prompt: "Create a daily schedule with priorities for the following tasks:\nTasks: {tasks}",
    inputs: [
      { label: "Tasks", key: "tasks", placeholder: "e.g., Reply to emails, Finish report, Team meeting", type: "textarea" }
    ],
    demoData: {
      tasks: "Reply to emails, Finish report, Team meeting"
    }
  },
  {
    id: "training-content",
    name: "Training Content Generator",
    icon: GraduationCap,
    prompt: "Create training content including an outline, exercises, and a quiz for:\nTopic: {topic}",
    inputs: [
      { label: "Topic", key: "topic", placeholder: "e.g., Introduction to React Hooks", type: "text" }
    ],
    demoData: {
      topic: "Introduction to React Hooks"
    }
  },
  {
    id: "interview-question",
    name: "Interview Question Generator",
    icon: MessageSquare,
    prompt: "Generate basic, intermediate, and advanced interview questions for:\nRole: {role}",
    inputs: [
      { label: "Role", key: "role", placeholder: "e.g., Data Scientist", type: "text" }
    ],
    demoData: {
      role: "Data Scientist"
    }
  },
  {
    id: "business-report",
    name: "Business Report Generator",
    icon: BarChart3,
    prompt: "Generate a business report including a summary, insights, and recommendations based on the following data:\nData: {data}",
    inputs: [
      { label: "Data", key: "data", placeholder: "Paste business data here...", type: "textarea" }
    ],
    demoData: {
      data: "Q1 Sales: $1M, Q2 Sales: $1.2M, Growth: 20%"
    }
  },
  {
    id: "multi-agent-research",
    name: "Multi-Agent Research System",
    icon: Search,
    prompt: "Perform a multi-agent research on the following topic and generate insights, summarized findings, and a final report:\nResearch topic: {topic}",
    inputs: [
      { label: "Research Topic", key: "topic", placeholder: "e.g., The future of renewable energy in 2030", type: "text" }
    ],
    demoData: {
      topic: "The future of renewable energy in 2030"
    }
  }
];
