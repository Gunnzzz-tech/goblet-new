const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const XML_FEED_URL = 'https://joveo-e30ca98e.s3-accelerate.amazonaws.com/6072781b/80b07119-aab8-48e0-9606-d04b031cb0cb.xml';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  description: string;
  requirements: string;
  responsibilities: string;
  role: string;
  category: string;
  location: string;
  isRemote: boolean;
  workSchedule: string[];
  employmentType: string[];
  experienceLevel: string;
  salaryMin: number;
  salaryMax: number;
  salaryType: string;
  status: string;
  company: {
    id: string;
    name: string;
    logo?: string;
    industry?: string;
  };
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'JOB_SEEKER' | 'EMPLOYER' | 'ADMIN';
  avatar?: string;
}

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  coverLetter: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  status: string;
  createdAt: string;
  job?: Job;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = localStorage.getItem('token');
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();
      
      if (!response.ok) {
        return {
          success: false,
          error: data.error || {
            code: 'UNKNOWN_ERROR',
            message: 'An unexpected error occurred',
          },
        };
      }

      return {
        success: true,
        data: data.data || data,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'NETWORK_ERROR',
          message: error instanceof Error ? error.message : 'Network error occurred',
        },
      };
    }
  }

  // Auth endpoints
  async register(email: string, password: string, firstName: string, lastName: string, role: string) {
    return this.request<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, firstName, lastName, role }),
    });
  }

  async login(email: string, password: string) {
    return this.request<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async logout() {
    localStorage.removeItem('token');
    return this.request('/auth/logout', { method: 'POST' });
  }

  async getCurrentUser() {
    return this.request<User>('/auth/me');
  }

  async getGoogleAuthUrl() {
    return this.request<{ url: string }>('/auth/google');
  }

  // Job endpoints
  async getJobs(params?: {
    keyword?: string;
    location?: string;
    minSalary?: number;
    maxSalary?: number;
    experience?: string;
    workSchedule?: string;
    employment?: string;
    category?: string;
    page?: number;
    limit?: number;
    sort?: string;
    order?: 'asc' | 'desc';
  }) {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, String(value));
        }
      });
    }
    const queryString = queryParams.toString();
    return this.request<{ jobs: Job[]; pagination: any }>(
      `/jobs${queryString ? `?${queryString}` : ''}`
    );
  }

  async getJobById(id: string) {
    return this.request<Job>(`/jobs/${id}`);
  }

  async getJobBySlug(slug: string) {
    return this.request<Job>(`/jobs/slug/${slug}`);
  }

  async createJob(jobData: Partial<Job>) {
    return this.request<Job>('/jobs', {
      method: 'POST',
      body: JSON.stringify(jobData),
    });
  }

  async updateJob(id: string, jobData: Partial<Job>) {
    return this.request<Job>(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(jobData),
    });
  }

  async deleteJob(id: string) {
    return this.request(`/jobs/${id}`, {
      method: 'DELETE',
    });
  }

  // Application endpoints
  async submitApplication(jobId: string, coverLetter: string, resumeUrl?: string, portfolioUrl?: string) {
    return this.request<Application>('/applications', {
      method: 'POST',
      body: JSON.stringify({ jobId, coverLetter, resumeUrl, portfolioUrl }),
    });
  }

  async getUserApplications() {
    return this.request<Application[]>('/applications');
  }

  async getJobApplications(jobId: string) {
    return this.request<Application[]>(`/applications/job/${jobId}`);
  }

  async updateApplicationStatus(id: string, status: string) {
    return this.request<Application>(`/applications/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // User endpoints
  async getUserProfile() {
    return this.request('/users/profile');
  }

  async updateUserProfile(profileData: any) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Company endpoints
  async getCompanies() {
    return this.request('/companies');
  }

  async getCompanyById(id: string) {
    return this.request(`/companies/${id}`);
  }

  async createCompany(companyData: any) {
    return this.request('/companies', {
      method: 'POST',
      body: JSON.stringify(companyData),
    });
  }

  async updateCompany(id: string, companyData: any) {
    return this.request(`/companies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(companyData),
    });
  }

  // Contact endpoint
  async submitContactForm(name: string, email: string, message: string) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify({ name, email, message }),
    });
  }

  // Fetch jobs from XML feed
  async getJobsFromXMLFeed(): Promise<ApiResponse<{ jobs: Job[]; pagination: any }>> {
    try {
      const response = await fetch(XML_FEED_URL, {
        method: 'GET',
        headers: {
          'Accept': 'application/xml, text/xml',
        },
      });

      if (!response.ok) {
        return {
          success: false,
          error: {
            code: 'FETCH_ERROR',
            message: 'Failed to fetch XML feed',
          },
        };
      }

      const xmlText = await response.text();
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

      // Check for parsing errors
      const parserError = xmlDoc.querySelector('parsererror');
      if (parserError) {
        return {
          success: false,
          error: {
            code: 'PARSE_ERROR',
            message: 'Failed to parse XML feed',
          },
        };
      }

      // Parse jobs from XML
      const jobElements = xmlDoc.querySelectorAll('job');
      const jobs: Job[] = Array.from(jobElements).map((jobEl) => {
        const getTextContent = (tagName: string): string => {
          return jobEl.querySelector(tagName)?.textContent?.trim() || '';
        };

        const id = getTextContent('referencenumber') || getTextContent('id') || Math.random().toString(36).substr(2, 9);
        const title = getTextContent('title');
        const company = getTextContent('company');
        const city = getTextContent('city');
        const state = getTextContent('state');
        const country = getTextContent('country');
        const location = [city, state, country].filter(Boolean).join(', ') || getTextContent('location');
        const description = getTextContent('description');
        const jobtype = getTextContent('jobtype') || getTextContent('employmenttype');
        const category = getTextContent('category') || getTextContent('jobcategory');
        const url = getTextContent('url');
        const date = getTextContent('date') || getTextContent('pubdate');
        const salary = getTextContent('salary');
        const experience = getTextContent('experience') || getTextContent('experiencelevel');

        // Parse salary range
        let salaryMin = 0;
        let salaryMax = 0;
        if (salary) {
          const salaryMatch = salary.match(/(\d+(?:,\d+)?(?:\.\d+)?)\s*-?\s*(\d+(?:,\d+)?(?:\.\d+)?)?/);
          if (salaryMatch) {
            salaryMin = parseFloat(salaryMatch[1].replace(/,/g, ''));
            salaryMax = salaryMatch[2] ? parseFloat(salaryMatch[2].replace(/,/g, '')) : salaryMin;
          }
        }

        return {
          id,
          title,
          slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          description,
          requirements: description, // Using description as requirements for now
          responsibilities: description,
          role: category || 'General',
          category: category || 'Other',
          location,
          isRemote: location.toLowerCase().includes('remote') || jobtype?.toLowerCase().includes('remote'),
          workSchedule: [jobtype || 'Full-time'],
          employmentType: [jobtype || 'Full-time'],
          experienceLevel: experience || 'Entry Level',
          salaryMin,
          salaryMax,
          salaryType: 'yearly',
          status: 'ACTIVE',
          company: {
            id: company.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            name: company,
            logo: undefined,
            industry: category,
          },
          createdAt: date || new Date().toISOString(),
        };
      });

      return {
        success: true,
        data: {
          jobs,
          pagination: {
            total: jobs.length,
            page: 1,
            limit: jobs.length,
            totalPages: 1,
          },
        },
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'NETWORK_ERROR',
          message: error instanceof Error ? error.message : 'Failed to fetch XML feed',
        },
      };
    }
  }
}

export const api = new ApiClient(API_BASE_URL);

