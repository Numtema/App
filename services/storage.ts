import { Project } from '../types';

const STORAGE_KEY = 'prompt_engineer_projects_v1';

export const saveProject = (project: Project) => {
  const projects = getProjects();
  const existingIndex = projects.findIndex((p) => p.id === project.id);
  
  if (existingIndex >= 0) {
    projects[existingIndex] = project;
  } else {
    projects.unshift(project);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
};

export const getProjects = (): Project[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Failed to load projects", e);
    return [];
  }
};

export const deleteProject = (id: string) => {
  const projects = getProjects().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
};
