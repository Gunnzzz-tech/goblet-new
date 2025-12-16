import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Loader2, MapPin, Briefcase, Calendar, ChevronDown, Filter, X, Check } from 'lucide-react';
import { api, Job } from '../lib/api';
import JobCard from './JobCard';
import { gtm } from '../lib/gtm';
import { Menu, Transition } from '@headlessui/react'
import SEO from './SEO';

export default function JobListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [allJobs, setAllJobs] = useState<Job[]>(() => {
    const initial = api.getInitialJobs();
    return initial;
  });
  const [loading, setLoading] = useState(allJobs.length === 0);

  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [workLocation, setWorkLocation] = useState(searchParams.get('location') || '');
  const [experience, setExperience] = useState(searchParams.get('experience') || '');
  const [jobType, setJobType] = useState(searchParams.get('type') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [dateFilter, setDateFilter] = useState(searchParams.get('date') || '');
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 500]);

  const [workSchedule, setWorkSchedule] = useState<string[]>([]);
  const [employmentType, setEmploymentType] = useState<string[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 20;
  const [sortBy, setSortBy] = useState('lastUpdated')
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Location dropdown state
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const locationDropdownRef = useRef<HTMLDivElement>(null);

  // Experience dropdown state
  const [showExperienceDropdown, setShowExperienceDropdown] = useState(false);
  const experienceDropdownRef = useRef<HTMLDivElement>(null);

  const experienceRanges = ['0-2 years', '2-5 years', '5-7 years', '7-9 years', '10+ years'];

  // Simplified categories state for AI/Non-AI filtering (Sidebar)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Detailed categories list
  const jobCategories = [
    "AI",
    "IT services",
    "Healthcare",
    "Manufacturing & production",
    "Supply chain",
    "Infrastructure",
    "Transport",
    "Real Estate",
    "Finance & accounting",
    "Consulting",
    "Sales & Marketing",
    "Hospitality",
    "Media, Entertainment",
    "Education",
    "Others"
  ];

  const fetchJobs = async () => {
    if (allJobs.length === 0) setLoading(true);
    try {
      const response = await api.getJobsFromXMLFeed();
      if (response.success && response.data) {
        setAllJobs(response.data.jobs);
      } else {
        console.error('Failed to fetch jobs:', response.error);
      }
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter jobs based on all criteria
  const filteredJobs = useMemo(() => {
    return allJobs.filter((job) => {
      // Keyword filter
      const matchesKeyword = !keyword ||
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.company.name.toLowerCase().includes(keyword.toLowerCase()) ||
        job.description?.toLowerCase().includes(keyword.toLowerCase());

      // Location filter
      const matchesLocation = !workLocation ||
        job.location?.toLowerCase().includes(workLocation.toLowerCase());

      // Experience filter
      let matchesExperience = true;
      if (experience) {
        const rangeMatch = experience.match(/(\d+)\s*-\s*(\d+)/);
        const plusMatch = experience.match(/(\d+)\+/);

        if (rangeMatch || plusMatch) {
          const filterMin = rangeMatch ? parseInt(rangeMatch[1]) : parseInt(plusMatch![1]);
          const filterMax = rangeMatch ? parseInt(rangeMatch[2]) : 100;

          const jobExpStr = job.experienceLevel || '';
          const jobNumMatch = jobExpStr.match(/(\d+)/);

          if (jobNumMatch) {
            const jobYears = parseInt(jobNumMatch[1]);
            // Check if job requirement falls within filter range (loosely)
            // If job says "3 years", and filter is "2-5", it matches.
            matchesExperience = jobYears >= filterMin && jobYears <= filterMax;
          } else {
            // Handle keywords if no number found
            const lowerExp = jobExpStr.toLowerCase();
            if (filterMin === 0 && lowerExp.includes('entry')) {
              matchesExperience = true;
            } else if (filterMin >= 5 && (lowerExp.includes('senior') || lowerExp.includes('lead'))) {
              matchesExperience = true;
            } else {
              // Fallback to strict string match if numerical comparison wasn't possible
              matchesExperience = lowerExp.includes(experience.toLowerCase());
            }
          }
        } else {
          // Not a range query, use standard string search
          matchesExperience = (job.experienceLevel?.toLowerCase().includes(experience.toLowerCase()) ||
            job.title.toLowerCase().includes(experience.toLowerCase())) ?? false;
        }
      }

      // Job type filter (Employment Type: In office, Remote, Hybrid)
      const matchesJobType = !employmentType.length || employmentType.some(type => {
        const t = type.toLowerCase();
        const isRemote = job.isRemote ||
          job.location?.toLowerCase().includes('remote') ||
          job.description?.toLowerCase().includes('remote job') ||
          job.title.toLowerCase().includes('remote');

        const isHybrid = job.location?.toLowerCase().includes('hybrid') ||
          job.description?.toLowerCase().includes('hybrid') ||
          job.employmentType?.some(et => et.toLowerCase().includes('hybrid'));

        if (t === 'remote') return isRemote;
        if (t === 'hybrid') return isHybrid;
        if (t === 'in office') return !isRemote && !isHybrid;

        // Fallback for any other types if added later
        return job.employmentType?.some(et => et.toLowerCase().includes(t));
      });

      // Category filter (Detailed Industries)
      const matchesCategory = !selectedCategories.length || selectedCategories.some(cat => {
        const lowerTitle = (job.title || '').toLowerCase();
        const lowerDesc = (job.description || '').toLowerCase();
        const lowerCategory = (job.category || '').toLowerCase();
        const lowerIndustry = (job.company?.industry || '').toLowerCase();
        const combinedText = `${lowerTitle} ${lowerDesc} ${lowerCategory} ${lowerIndustry}`;

        // Helper to check keywords
        const has = (keywords: string[]) => keywords.some(k => combinedText.includes(k));

        switch (cat) {
          case 'AI':
            return has(['ai ', 'artificial intelligence', 'machine learning', 'data science', 'neural network', 'deep learning', 'gpt', 'llm', 'nlp', 'computer vision', 'prompt engineer']);
          case 'IT services':
            return !has(['ai ', 'artificial intelligence']) && has(['it ', 'software', 'developer', 'engineer', 'technolog', 'computer', 'web', 'app', 'system', 'cloud', 'cyber', 'network', 'data', 'information technology']);
          case 'Healthcare':
            return has(['health', 'medical', 'nurs', 'doctor', 'clinic', 'pharma', 'biotech', 'care']);
          case 'Manufacturing & production':
            return has(['manufactur', 'production', 'factory', 'plant', 'assembly', 'industrial']);
          case 'Supply chain':
            return has(['supply chain', 'logistic', 'warehouse', 'procur', 'distribution', 'inventory', 'shipping']);
          case 'Infrastructure':
            return has(['infrastructure', 'civil', 'construction', 'utility', 'energy', 'telecom']);
          case 'Transport':
            return has(['transport', 'driver', 'fleet', 'aviation', 'vehicle', 'automotive', 'delivery']);
          case 'Real Estate':
            return has(['real estate', 'property', 'realtor', 'housing', 'estate']);
          case 'Finance & accounting':
            return has(['financ', 'account', 'audit', 'tax', 'bank', 'invest', 'wealth', 'insurance']);
          case 'Consulting':
            return has(['consult', 'advis']);
          case 'Sales & Marketing':
            return has(['sales', 'marketing', 'brand', 'business development', 'seo', 'content', 'social media']);
          case 'Hospitality':
            return has(['hospitality', 'hotel', 'restaurant', 'food', 'travel', 'tourism', 'chef', 'resort']);
          case 'Media, Entertainment':
            return has(['media', 'entertainment', 'video', 'design', 'creative', 'art', 'journalis', 'production']);
          case 'Education':
            return has(['education', 'teach', 'school', 'university', 'academic', 'student', 'professor', 'tutor']);
          case 'Others':
            // For "Others", we match if it doesn't comfortably fit high-volume categories, or explicitly generic
            return has(['general', 'other', 'admin', 'clerk']) || !has(['software', 'health', 'manufactur', 'financ', 'sales', 'nurs', 'driver']);
          default:
            return false;
        }
      });

      // Working schedule filter
      const matchesWorkSchedule = workSchedule.length === 0 ||
        workSchedule.some(schedule =>
          job.workSchedule?.some(ws => ws.toLowerCase().includes(schedule.toLowerCase())) ||
          job.employmentType?.some(et => et.toLowerCase().includes(schedule.toLowerCase()))
        );

      return matchesKeyword && matchesLocation && matchesExperience &&
        matchesJobType && matchesCategory && matchesWorkSchedule;
    });
  }, [allJobs, keyword, workLocation, experience, employmentType, selectedCategories, workSchedule]);

  // Sort jobs
  const sortedJobs = useMemo(() => {
    // Create a copy to avoid mutating the original array
    const jobsToSort = [...filteredJobs];

    return jobsToSort.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
        case 'lastUpdated':
          // Sort by createdAt descending
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'salaryHigh':
          // Sort by salaryMax descending
          return (b.salaryMax || 0) - (a.salaryMax || 0);
        case 'salaryLow':
          // Sort by salaryMin ascending
          return (a.salaryMin || 0) - (b.salaryMin || 0);
        case 'relevant':
        default:
          // For relevant, we could just keep default, or maybe prioritise exact matches if we had score.
          // For now, keeping default order (often already loosely sorted or random)
          return 0;
      }
    });
  }, [filteredJobs, sortBy]);

  // Extract unique locations
  const uniqueLocations = useMemo(() => {
    const locations = allJobs
      .map(job => job.location)
      .filter(loc => loc && loc.trim() !== '') // Filter out empty/null
      .map(loc => loc!.trim()); // Non-null assertion safe due to filter

    // De-duplicate
    return [...new Set(locations)].sort((a, b) => a.localeCompare(b));
  }, [allJobs]);

  const filteredLocations = useMemo(() => {
    return workLocation
      ? uniqueLocations.filter(loc => loc.toLowerCase().includes(workLocation.toLowerCase()))
      : uniqueLocations;
  }, [uniqueLocations, workLocation]);

  // Handle outside click for location and experience dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (locationDropdownRef.current && !locationDropdownRef.current.contains(event.target as Node)) {
        setShowLocationDropdown(false);
      }
      if (experienceDropdownRef.current && !experienceDropdownRef.current.contains(event.target as Node)) {
        setShowExperienceDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleWorkSchedule = (schedule: string) => {
    setWorkSchedule((prev) =>
      prev.includes(schedule) ? prev.filter((s) => s !== schedule) : [...prev, schedule]
    );
  };

  const toggleEmploymentType = (type: string) => {
    setEmploymentType((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };



  const handleSalaryRangeChange = (value: number) => {
    const newRange: [number, number] = [value, salaryRange[1]];
    if (newRange[0] > newRange[1]) {
      newRange[1] = newRange[0];
    }
    setSalaryRange(newRange);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    // Track search event
    gtm.trackJobSearch(keyword, filteredJobs.length);

    // Update URL params
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (workLocation) params.set('location', workLocation);
    if (experience) params.set('experience', experience);
    if (jobType) params.set('type', jobType);
    if (category) params.set('category', category);
    setSearchParams(params);
  };

  const handleJobClick = (job: Job) => {
    navigate(`/jobs/${job.id}`, { state: { job } });
  };

  // Pagination
  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const endIndex = startIndex + jobsPerPage;
  const currentJobs = sortedJobs.slice(startIndex, endIndex);



  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-12">
      <SEO
        title="Jobs"
        description="Browse thousands of job opportunities. Find your next role with Joblet's AI-powered job matching."
      />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar & Mobile Filter Toggle */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search jobs..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50"
              >
                <Filter className="h-5 w-5" />
                Filters
              </button>
              <button type="submit" className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
                Search
              </button>
            </div>
          </div>
        </form>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-transparent rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-4">Filters</h3>

              <div className="space-y-6">
                {/* Working Schedule */}
                <div>
                  <h4 className="text-sm font-medium mb-3">Working schedule</h4>
                  <div className="space-y-2">
                    {['Full time', 'Part time', 'Internship'].map((schedule) => (
                      <label key={schedule} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={workSchedule.includes(schedule)}
                          onChange={() => toggleWorkSchedule(schedule)}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                        <span className="ml-2 text-sm">{schedule}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Employment Type */}
                <div>
                  <h4 className="text-sm font-medium mb-3">Employment type</h4>
                  <div className="space-y-2">
                    {['In office', 'Remote', 'Hybrid'].map((type) => (
                      <label key={type} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={employmentType.includes(type)}
                          onChange={() => toggleEmploymentType(type)}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                        <span className="ml-2 text-sm">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h4 className="text-sm font-medium mb-3">Categories</h4>
                  <div className="space-y-2">
                    {jobCategories.map((cat) => (
                      <label key={cat} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={() => {
                            setSelectedCategories(prev =>
                              prev.includes(cat)
                                ? prev.filter(c => c !== cat)
                                : [...prev, cat]
                            );
                          }}
                          className="w-4 h-4 text-blue-600 rounded"
                        />
                        <span className="ml-2 text-sm">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          {showMobileFilters && (
            <div className="fixed inset-0 z-50 lg:hidden font-sans">
              <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-[80%] max-w-[320px] bg-white shadow-xl overflow-y-auto p-6 animate-in slide-in-from-right duration-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-lg">Filters</h3>
                  <button onClick={() => setShowMobileFilters(false)} className="p-2 hover:bg-gray-100 rounded-full">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Additional Mobile Filters (moved from horizontal bar) */}

                  {/* Work Location Mobile */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Location</h4>
                    <div className="relative w-full" ref={locationDropdownRef}>
                      <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 w-full border border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Work location"
                          value={workLocation}
                          onChange={(e) => setWorkLocation(e.target.value)}
                          onFocus={() => setShowLocationDropdown(true)}
                          className="text-sm bg-transparent outline-none flex-1 min-w-0"
                        />
                        <ChevronDown
                          className={`w-3 h-3 text-gray-400 cursor-pointer transition-transform ${showLocationDropdown ? 'rotate-180' : ''}`}
                          onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                        />
                      </div>

                      {showLocationDropdown && (
                        <div className="absolute z-50 mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
                          <div className="p-1">
                            <div
                              className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded flex items-center justify-between ${workLocation === '' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
                              onClick={() => {
                                setWorkLocation('');
                                setShowLocationDropdown(false);
                              }}
                            >
                              All Locations
                              {workLocation === '' && <Check className="w-4 h-4" />}
                            </div>
                            {filteredLocations.map((loc) => (
                              <div
                                key={loc}
                                className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded flex items-center justify-between ${workLocation === loc ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
                                onClick={() => {
                                  setWorkLocation(loc);
                                  setShowLocationDropdown(false);
                                }}
                              >
                                {loc}
                                {workLocation === loc && <Check className="w-4 h-4" />}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Experience Mobile */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Experience</h4>
                    <div className="relative w-full" ref={experienceDropdownRef}>
                      <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 w-full border border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                        <Briefcase className="w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Experience (e.g. 0-2 years)"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          onFocus={() => setShowExperienceDropdown(true)}
                          className="text-sm bg-transparent outline-none flex-1 min-w-0"
                        />
                        <ChevronDown
                          className={`w-3 h-3 text-gray-400 cursor-pointer transition-transform ${showExperienceDropdown ? 'rotate-180' : ''}`}
                          onClick={() => setShowExperienceDropdown(!showExperienceDropdown)}
                        />
                      </div>

                      {showExperienceDropdown && (
                        <div className="absolute z-50 mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
                          <div className="p-1">
                            {experienceRanges.map((range) => (
                              <div
                                key={range}
                                className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded flex items-center justify-between ${experience === range ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
                                onClick={() => {
                                  setExperience(range);
                                  setShowExperienceDropdown(false);
                                }}
                              >
                                {range}
                                {experience === range && <Check className="w-4 h-4" />}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Date Mobile */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Date Posted</h4>
                    <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 w-full border border-gray-300">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <input
                        type="date"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        className="text-sm bg-transparent outline-none flex-1 min-w-0"
                      />
                    </div>
                  </div>

                  {/* Salary Range Mobile */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-medium">Salary Range</h4>
                      <span className="text-xs text-gray-500">${salaryRange[0]} - ${salaryRange[1]}/hr</span>
                    </div>
                    <div className="relative flex items-center gap-1">
                      <span className="text-[10px] text-gray-400">$0</span>
                      <input
                        type="range"
                        min="0"
                        max="500"
                        step="10"
                        value={salaryRange[0]}
                        onChange={(e) => handleSalaryRangeChange(parseInt(e.target.value))}
                        className="w-full h-1 rounded-lg cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #3b82f6 ${((salaryRange[0] / 500) * 100)}%, #e5e7eb ${((salaryRange[0] / 500) * 100)}%)`,
                          accentColor: '#3b82f6',
                        }}
                      />
                      <span className="text-[10px] text-gray-400">$500</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 my-4"></div>
                  <div>
                    <h4 className="text-sm font-medium mb-3">Working schedule</h4>
                    <div className="space-y-2">
                      {['Full time', 'Part time', 'Internship'].map((schedule) => (
                        <label key={schedule} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={workSchedule.includes(schedule)}
                            onChange={() => toggleWorkSchedule(schedule)}
                            className="w-4 h-4 text-blue-600 rounded"
                          />
                          <span className="ml-2 text-sm">{schedule}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Employment Type Mobile */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Employment type</h4>
                    <div className="space-y-2">
                      {['In office', 'Remote', 'Hybrid'].map((type) => (
                        <label key={type} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={employmentType.includes(type)}
                            onChange={() => toggleEmploymentType(type)}
                            className="w-4 h-4 text-blue-600 rounded"
                          />
                          <span className="ml-2 text-sm">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Categories Mobile */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Categories</h4>
                    <div className="space-y-2">
                      {jobCategories.map((cat) => (
                        <label key={cat} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(cat)}
                            onChange={() => {
                              setSelectedCategories(prev =>
                                prev.includes(cat)
                                  ? prev.filter(c => c !== cat)
                                  : [...prev, cat]
                              );
                            }}
                            className="w-4 h-4 text-blue-600 rounded"
                          />
                          <span className="ml-2 text-sm">{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg font-medium"
                  >
                    Show Results
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="flex-1 min-w-0">
            {/* Horizontal Filters Row - Hidden on Mobile */}
            <div className="hidden lg:flex flex-wrap items-center gap-4 mb-6">
              {/* Work Location Dropdown */}
              <div className="relative w-full md:w-[180px]" ref={locationDropdownRef}>
                <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 w-full border border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Work location"
                    value={workLocation}
                    onChange={(e) => setWorkLocation(e.target.value)}
                    onFocus={() => setShowLocationDropdown(true)}
                    className="text-sm bg-transparent outline-none flex-1 min-w-0"
                  />
                  <ChevronDown
                    className={`w-3 h-3 text-gray-400 cursor-pointer transition-transform ${showLocationDropdown ? 'rotate-180' : ''}`}
                    onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  />
                </div>

                {/* Dropdown Menu */}
                {showLocationDropdown && (
                  <div className="absolute z-50 mt-1 w-[240px] bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
                    <div className="p-1">
                      <div
                        className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded flex items-center justify-between ${workLocation === '' ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
                        onClick={() => {
                          setWorkLocation('');
                          setShowLocationDropdown(false);
                        }}
                      >
                        All Locations
                        {workLocation === '' && <Check className="w-4 h-4" />}
                      </div>
                      {filteredLocations.map((loc) => (
                        <div
                          key={loc}
                          className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded flex items-center justify-between ${workLocation === loc ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
                          onClick={() => {
                            setWorkLocation(loc);
                            setShowLocationDropdown(false);
                          }}
                        >
                          {loc}
                          {workLocation === loc && <Check className="w-4 h-4" />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Experience */}
              <div className="relative w-full md:w-[180px]" ref={experienceDropdownRef}>
                <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 w-full border border-gray-300 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                  <Briefcase className="w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Experience"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    onFocus={() => setShowExperienceDropdown(true)}
                    className="text-sm bg-transparent outline-none flex-1 min-w-0"
                  />
                  <ChevronDown
                    className={`w-3 h-3 text-gray-400 cursor-pointer transition-transform ${showExperienceDropdown ? 'rotate-180' : ''}`}
                    onClick={() => setShowExperienceDropdown(!showExperienceDropdown)}
                  />
                </div>

                {showExperienceDropdown && (
                  <div className="absolute z-50 mt-1 w-[240px] bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-y-auto">
                    <div className="p-1">
                      {experienceRanges.map((range) => (
                        <div
                          key={range}
                          className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 rounded flex items-center justify-between ${experience === range ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
                          onClick={() => {
                            setExperience(range);
                            setShowExperienceDropdown(false);
                          }}
                        >
                          {range}
                          {experience === range && <Check className="w-4 h-4" />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Date */}
              <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 w-full md:w-[180px] border border-gray-300">
                <Calendar className="w-4 h-4 text-gray-400" />
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="text-sm bg-transparent outline-none flex-1 min-w-0"
                />
              </div>

              {/* Salary Range */}
              <div className="w-full md:w-[160px]">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium">Salary (${salaryRange[0]} - ${salaryRange[1]})/hr</span>
                </div>
                <div className="relative flex items-center gap-1">
                  <span className="text-[10px] text-gray-400">$0</span>
                  <input
                    type="range"
                    min="0"
                    max="500"
                    step="10"
                    value={salaryRange[0]}
                    onChange={(e) => handleSalaryRangeChange(parseInt(e.target.value))}
                    className="w-full h-1 rounded-lg cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #3b82f6 ${((salaryRange[0] / 500) * 100)}%, #e5e7eb ${((salaryRange[0] / 500) * 100)}%)`,
                      accentColor: '#3b82f6',
                    }}
                  />
                  <span className="text-[10px] text-gray-400">$500</span>
                </div>
              </div>
            </div>

            {/* Jobs Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredJobs.length)} of 50,000+ jobs
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                <span className="text-gray-500 text-sm whitespace-nowrap">Sort by:</span>

                <Menu as="div" className="relative">
                  {/* Menu button content omitted, assuming standard button */}
                  <Menu.Button className="flex items-center gap-2 bg-white px-4 py-2 text-sm font-medium text-gray-900 rounded-lg border border-gray-300 hover:bg-gray-50 shadow-sm whitespace-nowrap">
                    {sortBy === 'lastUpdated' && 'Last updated'}
                    {sortBy === 'newest' && 'Newest first'}
                    {sortBy === 'salaryHigh' && 'Salary: High to Low'}
                    {sortBy === 'salaryLow' && 'Salary: Low to High'}
                    {sortBy === 'relevant' && 'Most relevant'}
                    <ChevronDown className="w-4 h-4" />
                  </Menu.Button>

                  <Transition
                    enter="transition duration-100 ease-out"
                    enterFrom="transform scale-95 opacity-0"
                    enterTo="transform scale-100 opacity-100"
                    leave="transition duration-75 ease-out"
                    leaveFrom="transform scale-100 opacity-100"
                    leaveTo="transform scale-95 opacity-0"
                  >
                    <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                      <div className="p-2">
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => setSortBy('lastUpdated')}
                              className={`${active ? 'bg-blue-50 text-blue-600' : 'text-gray-900'
                                } group flex w-full items-center rounded-md px-3 py-2 text-sm`}
                            >
                              Last updated
                            </button>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => setSortBy('newest')}
                              className={`${active ? 'bg-blue-50 text-blue-600' : 'text-gray-900'
                                } group flex w-full items-center rounded-md px-3 py-2 text-sm`}
                            >
                              Newest first
                            </button>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => setSortBy('salaryHigh')}
                              className={`${active ? 'bg-blue-50 text-blue-600' : 'text-gray-900'
                                } group flex w-full items-center rounded-md px-3 py-2 text-sm`}
                            >
                              Salary: High to Low
                            </button>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => setSortBy('salaryLow')}
                              className={`${active ? 'bg-blue-50 text-blue-600' : 'text-gray-900'
                                } group flex w-full items-center rounded-md px-3 py-2 text-sm`}
                            >
                              Salary: Low to High
                            </button>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={() => setSortBy('relevant')}
                              className={`${active ? 'bg-blue-50 text-blue-600' : 'text-gray-900'
                                } group flex w-full items-center rounded-md px-3 py-2 text-sm`}
                            >
                              Most relevant
                            </button>
                          )}
                        </Menu.Item>
                      </div>
                    </Menu.Items>
                  </Transition>
                </Menu>
              </div>
            </div>

            {/* Jobs Content */}
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No jobs found matching your filters.</p>
                <p className="text-sm mt-2">Try adjusting your search criteria.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentJobs.map((job, index) => (
                    <div
                      key={job.id}
                      onClick={() => handleJobClick(job)}
                      className="cursor-pointer"
                    >
                      <JobCard
                        job={job}
                        index={index}
                      />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <button
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-gray-600">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage >= totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div >
  );
}

