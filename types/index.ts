// types/index.ts

export interface Project {
  _id: string;
  title: string;
  description: string;
  detailedDescription?: string;
  terminalCommand: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  imageUrl?: string;
  images?: string[];
  featured: boolean;
  category: "Web" | "Mobile" | "Desktop" | "API" | "Other";
  completionDate?: string;
  demoVideo?: string;
  githubStars?: number;
  challenges?: string;
  learnings?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  _id: string;
  name: string;
  level: number;
  icon?: string;
  category: string;
  createdAt: string;
}

export interface Experience {
  _id: string;
  title: string;
  company?: string;
  period: string;
  description?: string;
  achievements: string[];
}

export interface Article {
  _id: string;
  title: string;
  slug: string;
  content: string;
  published: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Command {
  _id: string;
  name: string;
  output: string;
  description: string;
  isCoreCommand: boolean;
  showInHeader: boolean;
}

export interface UserInfo {
  _id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  token: string;
}

// Redux State shapes
export interface ProjectListState {
  loading?: boolean;
  projects: Project[];
  error?: string;
}

export interface ProjectDetailsState {
  loading?: boolean;
  project: Partial<Project>;
  error?: string;
}

export interface ProjectMutationState {
  loading?: boolean;
  success?: boolean;
  project?: Project;
  error?: string;
}

export interface ProjectImageUploadState {
  loading?: boolean;
  success?: boolean;
  imageUrl?: string;
  error?: string;
}

export interface SkillListState {
  loading?: boolean;
  skills: Skill[];
  error?: string;
}

export interface SkillMutationState {
  loading?: boolean;
  success?: boolean;
  error?: string;
}

export interface ArticleListState {
  loading?: boolean;
  articles: Article[];
  error?: string;
}

export interface ArticleDetailsState {
  loading?: boolean;
  article?: Article;
  error?: string;
}

export interface ArticleMutationState {
  loading?: boolean;
  success?: boolean;
  error?: string;
}

export interface CommandListState {
  loading?: boolean;
  commands: Command[];
  error?: string;
}

export interface CommandMutationState {
  loading?: boolean;
  success?: boolean;
  error?: string;
}

export interface ExperienceListState {
  loading?: boolean;
  experiences: Experience[];
  error?: string;
}

export interface ExperienceMutationState {
  loading?: boolean;
  success?: boolean;
  error?: string;
}

export interface UserLoginState {
  loading?: boolean;
  userInfo?: UserInfo;
  error?: string;
}

export interface UserRegisterState {
  loading?: boolean;
  userInfo?: UserInfo;
  error?: string;
}

export interface RootState {
  userLogin: UserLoginState;
  userRegister: UserRegisterState;
  projectList: ProjectListState;
  projectDetails: ProjectDetailsState;
  projectCreate: ProjectMutationState;
  projectUpdate: ProjectMutationState;
  projectDelete: ProjectMutationState;
  projectImageUpload: ProjectImageUploadState;
  skillList: SkillListState;
  skillCreate: SkillMutationState;
  skillUpdate: SkillMutationState;
  skillDelete: SkillMutationState;
  commandList: CommandListState;
  commandDetails: CommandMutationState;
  commandCreate: CommandMutationState;
  commandUpdate: CommandMutationState;
  commandDelete: CommandMutationState;
  experienceList: ExperienceListState;
  experienceCreate: ExperienceMutationState;
  experienceUpdate: ExperienceMutationState;
  experienceDelete: ExperienceMutationState;
  articleList: ArticleListState;
  articleListAll: ArticleListState;
  articleDetails: ArticleDetailsState;
  articleCreate: ArticleMutationState;
  articleUpdate: ArticleMutationState;
  articleDelete: ArticleMutationState;
}