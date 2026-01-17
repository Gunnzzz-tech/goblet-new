import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Briefcase, Users, Building2, Shield, Zap, Clock, Linkedin, Twitter, Facebook, Instagram, BarChart3, Settings, TrendingUp, FolderOpen, Grid3x3, Bot, ArrowRight, Star } from 'lucide-react';
import AuthModal from '../components/AuthModal';
import SEO from '../components/SEO';

import { useAuth } from '../lib/auth-context';
import { motion } from 'framer-motion';
import '../styles/rocken.css';
import SlidingBrands from './SlidingBrands';
// @ts-ignore - Video file import
import jobletVideo from '../images/JOBLET.mp4';

// Define the type for categorized suggestions
interface CategoryGroup {
  category: string;
  roles: string[];
}

export default function LandingPage() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Search functionality for role suggestions
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState<CategoryGroup[]>([]);
  const searchBarRef = useRef<HTMLDivElement>(null);
  
  // Ref and state for BLOGS animation trigger
  const processSectionRef = useRef<HTMLElement>(null);
  const [shouldAnimateBlogs, setShouldAnimateBlogs] = useState(false);

  // Image carousel for features
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const featureImages = [
    '/images/ctc.jpg',
    '/images/ats.jpg',
    '/images/cpa.jpg'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % featureImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [featureImages.length]);

  // Image carousel for App Screen Card
  const [currentAppImageIndex, setCurrentAppImageIndex] = useState(0);
  const appImages = [
    '/images/refer.jpg',
    '/images/post.jpg',
    '/images/tick.png'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAppImageIndex((prevIndex) => (prevIndex + 1) % appImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [appImages.length]);

  // Video ref for autoplay
  const videoRef = useRef<HTMLVideoElement>(null);

  // Ensure video plays automatically and continuously
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Disable controls
      video.controls = false;
      video.setAttribute('controls', 'false');
      video.removeAttribute('controls');
      
      // Function to hide any controls that appear - VERY AGGRESSIVE
      const hideAllControls = () => {
        const videoRect = video.getBoundingClientRect();
        const videoCenterX = videoRect.left + videoRect.width / 2;
        const videoCenterY = videoRect.top + videoRect.height / 2;
        
        // Hide any buttons that might appear
        const buttons = document.querySelectorAll('button, [role="button"], [class*="play"], [class*="pause"], [class*="overlay"], [class*="control"]');
        buttons.forEach((btn) => {
          if (btn instanceof HTMLElement) {
            const rect = btn.getBoundingClientRect();
            const btnCenterX = rect.left + rect.width / 2;
            const btnCenterY = rect.top + rect.height / 2;
            
            // Check if button is within video area or near center
            const isInVideoArea = (
              rect.left >= videoRect.left - 50 &&
              rect.right <= videoRect.right + 50 &&
              rect.top >= videoRect.top - 50 &&
              rect.bottom <= videoRect.bottom + 50
            );
            
            // Check if button is near center (within 200px of center)
            const isNearCenter = (
              Math.abs(btnCenterX - videoCenterX) < 200 &&
              Math.abs(btnCenterY - videoCenterY) < 200
            );
            
            if (isInVideoArea || isNearCenter) {
              btn.style.display = 'none';
              btn.style.visibility = 'hidden';
              btn.style.opacity = '0';
              btn.style.pointerEvents = 'none';
              btn.style.width = '0';
              btn.style.height = '0';
              btn.style.maxWidth = '0';
              btn.style.maxHeight = '0';
              btn.style.position = 'absolute';
              btn.style.left = '-9999px';
              btn.style.top = '-9999px';
              btn.style.clip = 'rect(0, 0, 0, 0)';
            }
          }
        });
        
        // Also hide any elements with white/light background and circular shape in center
        const allElements = document.querySelectorAll('*');
        allElements.forEach((el) => {
          if (el instanceof HTMLElement && el !== video && !video.contains(el)) {
            const styles = window.getComputedStyle(el);
            const bgColor = styles.backgroundColor;
            const borderRadius = styles.borderRadius;
            const rect = el.getBoundingClientRect();
            const elCenterX = rect.left + rect.width / 2;
            const elCenterY = rect.top + rect.height / 2;
            
            // Check if element is white/light colored, circular, and near center
            const isWhiteOrLight = bgColor.includes('255') || bgColor.includes('rgb(255') || bgColor.includes('white') || bgColor.includes('rgba(255');
            const isCircular = borderRadius && (parseFloat(borderRadius) > rect.width * 0.3 || borderRadius === '50%' || borderRadius.includes('%'));
            const isNearCenter = (
              Math.abs(elCenterX - videoCenterX) < 150 &&
              Math.abs(elCenterY - videoCenterY) < 150 &&
              rect.width > 30 && rect.width < 200 &&
              rect.height > 30 && rect.height < 200
            );
            
            if (isWhiteOrLight && isCircular && isNearCenter) {
              el.style.display = 'none';
              el.style.visibility = 'hidden';
              el.style.opacity = '0';
              el.style.pointerEvents = 'none';
              el.style.width = '0';
              el.style.height = '0';
            }
          }
        });
      };
      
      // Function to play video
      const playVideo = async () => {
        try {
          video.muted = true; // Ensure muted for autoplay
          await video.play();
        } catch (error) {
          // If autoplay fails, try again after a short delay
          setTimeout(() => {
            video.play().catch(() => {
              // If still fails, try on user interaction
              const tryPlayOnInteraction = () => {
                video.play().then(() => {
                  document.removeEventListener('click', tryPlayOnInteraction);
                  document.removeEventListener('touchstart', tryPlayOnInteraction);
                }).catch(() => {});
              };
              document.addEventListener('click', tryPlayOnInteraction, { once: true });
              document.addEventListener('touchstart', tryPlayOnInteraction, { once: true });
            });
          }, 100);
        }
      };
      
      // Play when video is ready
      const handleCanPlay = () => {
        playVideo();
      };
      
      const handleLoadedData = () => {
        playVideo();
      };
      
      // Play immediately
      playVideo();
      
      // Hide controls immediately and continuously
      hideAllControls();
      const hideInterval = setInterval(hideAllControls, 100);
      
      // Also try when video data is loaded
      video.addEventListener('canplay', handleCanPlay);
      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('play', () => {
        playVideo();
        hideAllControls();
      });
      video.addEventListener('playing', hideAllControls);
      
      // Restart video if it ends (backup for loop attribute)
      const handleEnded = () => {
        video.currentTime = 0;
        playVideo();
        hideAllControls();
      };
      
      // Handle page visibility changes (when user switches tabs)
      const handleVisibilityChange = () => {
        if (!document.hidden) {
          playVideo();
          hideAllControls();
        }
      };
      
      // Handle video pause events (if browser pauses it)
      const handlePause = () => {
        if (!video.ended && !document.hidden) {
          playVideo();
        }
        hideAllControls();
      };
      
      video.addEventListener('ended', handleEnded);
      video.addEventListener('pause', handlePause);
      document.addEventListener('visibilitychange', handleVisibilityChange);
      
      // Use MutationObserver to watch for any controls that appear
      const observer = new MutationObserver(() => {
        hideAllControls();
      });
      
      observer.observe(video.parentElement || document.body, {
        childList: true,
        subtree: true,
        attributes: true
      });
      
      return () => {
        clearInterval(hideInterval);
        observer.disconnect();
        video.removeEventListener('canplay', handleCanPlay);
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('play', playVideo);
        video.removeEventListener('playing', hideAllControls);
        video.removeEventListener('ended', handleEnded);
        video.removeEventListener('pause', handlePause);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      };
    }
  }, []);

  // Observe process section to trigger BLOGS animation when 50% is visible
  useEffect(() => {
    const processSection = processSectionRef.current;
    if (!processSection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Trigger when 50% of the process section is visible
          if (entry.intersectionRatio >= 0.50) {
            setShouldAnimateBlogs(true);
          }
        });
      },
      {
        threshold: 0.50, // Trigger at 50% visibility
      }
    );

    observer.observe(processSection);

    return () => {
      observer.disconnect();
    };
  }, []);

  const roleCategories: CategoryGroup[] = [
    {
      category: "Technical Roles",
      roles: [
        "Software Engineer",
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "DevOps Engineer",
        "QA Engineer",
        "Cloud Architect",
        "Cybersecurity Analyst",
        "AI/ML Engineer",
        "Data Scientist",
        "Mobile Developer",
        "Systems Administrator"
      ]
    },
    {
      category: "Business & Management",
      roles: [
        "Product Manager",
        "Project Manager",
        "Business Analyst",
        "Operations Manager",
        "Sales Manager",
        "Account Executive",
        "Marketing Manager",
        "HR Manager"
      ]
    },
    {
      category: "Design & Creative",
      roles: [
        "UI/UX Designer",
        "Graphic Designer",
        "Product Designer",
        "Visual Designer",
        "Motion Graphics Designer",
        "Content Designer"
      ]
    },
    {
      category: "Data & Analytics",
      roles: [
        "Data Analyst",
        "Data Engineer",
        "Business Intelligence Analyst",
        "Data Scientist",
        "Machine Learning Engineer",
        "Data Architect"
      ]
    },
    {
      category: "Customer Service",
      roles: [
        "Customer Support Specialist",
        "Client Service Representative",
        "Technical Support Engineer",
        "Customer Success Manager",
        "Account Manager"
      ]
    }
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    const filteredCategories = roleCategories.map(category => ({
      category: category.category,
      roles: category.roles.filter(role =>
        role.toLowerCase().includes(value.toLowerCase())
      )
    })).filter(category => category.roles.length > 0);

    setSuggestions(filteredCategories);
  };

  const handleSearchFocus = () => {
    // Show all categories with their roles when focused
    setSuggestions(roleCategories);
  };

  const handleRoleSelect = (role: string) => {
    setSearchTerm(role);
    setSuggestions([]);
    navigate(`/jobs?keyword=${encodeURIComponent(role)}`);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (searchBarRef.current && !searchBarRef.current.contains(event.target as Node)) {
      setSuggestions([]);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleFindJob = () => {
    if (searchTerm) {
      navigate(`/jobs?keyword=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate("/jobs");
    }
  };

  return (
    <>
      <SEO
        title="About Us"
        description="The Leading Platform for Your Next Career Move. Connecting talented professionals with career opportunities across industries."
      />
      <div className="isolate">
        <div className="min-h-screen bg-white flex flex-col">
          {/* NEW HERO SECTION */}
          <section className="relative flex items-center px-6 md:px-8 pt-8 md:pt-10 pb-20">
            <div className="max-w-7xl mx-auto w-full relative">
              {/* Left Content */}
              <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="relative z-10 max-w-7xl"
>
  <div className="flex flex-col lg:flex-row items-stretch gap-6 lg:gap-6">
    {/* Left Card - 60% width with very light blue background */}
    <div className="w-full lg:w-[60%] bg-blue-50 p-4 lg:p-6 flex flex-col justify-between relative rounded-3xl shadow-lg">
      {/* Main Heading */}
      <div className="mb-4">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-2">
          <span className="text-blue-900">5328</span>{' '}
          <span className="text-gray-900">Professionals have found Jobs here in </span>
          <span className="text-blue-900">last 28 days.</span>
          <br />
          <span className="text-lg md:text-xl lg:text-2xl text-gray-700 underline decoration-2 underline-offset-4">Do you want to be next?</span>
        </h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-0">
        <div className="bg-white rounded-lg p-3 shadow-md">
          <div className="text-center">
            <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">3346</div>
            <div className="text-xs md:text-sm font-medium text-gray-600">Recruiters</div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 shadow-md">
          <div className="text-center">
            <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">26</div>
            <div className="text-xs md:text-sm font-medium text-gray-600">Counties</div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 shadow-md">
          <div className="text-center">
            <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">2410</div>
            <div className="text-xs md:text-sm font-medium text-gray-600">Cities</div>
          </div>
        </div>
        <div className="bg-white rounded-lg p-3 shadow-md">
          <div className="text-center">
            <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">1037</div>
            <div className="text-xs md:text-sm font-medium text-gray-600">Companies</div>
          </div>
        </div>
      </div>

      {/* New Big Card - What's New Section */}
      <div className="-mt-8 bg-white rounded-3xl px-6 py-4 shadow-md">
        <div className="grid grid-cols-[40%_60%] gap-4 items-stretch">
          {/* Left Section - 40% */}
          <div className="flex flex-col">
            {/* What's New Text - Centered vertically and horizontally */}
            <div className="flex items-center justify-center mb-4 h-[80px]">
              <h2 className="text-4xl font-bold text-gray-900">
                What's New?
              </h2>
            </div>
            {/* Blogs card */}
            <div className="flex-1 flex min-h-0">
              <div 
                className="rounded-3xl shadow-md relative overflow-hidden flex flex-col w-full h-full bg-amber-50 border border-amber-100"
              >
                {/* Top Section - Abstract Visual */}
                <div className="relative h-[60%] bg-gradient-to-br from-pink-100 via-pink-50 to-amber-50 overflow-hidden">
                  {/* Circular Button with Star */}
                  <div className="absolute top-4 left-4 w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center z-10">
                    <Star className="w-5 h-5 text-white fill-white" />
                  </div>
                </div>
                
                {/* Bottom Section - Numbered List */}
                <div className="flex-1 flex flex-col pt-2">
                  <div className="px-4 pt-2.5 pb-2">
                    <h3 className="text-base font-bold text-black">Blogs</h3>
                  </div>
                  <div className="border-t border-amber-200 pt-3 px-4 pb-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-500">01/</span>
                      <span className="text-sm font-semibold text-gray-900">Post Your Blogs</span>
                    </div>
                  </div>
                  <div className="border-t border-amber-200 pt-3 px-4 pb-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-500">02/</span>
                      <span className="text-sm font-semibold text-gray-900">Get Market Insights</span>
                    </div>
                  </div>
                  <div className="border-t border-amber-200 pt-3 px-4 pb-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-500">03/</span>
                      <span className="text-sm font-semibold text-gray-900">Share Your Thoughts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - 60% */}
          <div className="flex flex-col gap-4">
            {/* 2 Features */}
            <div className="flex flex-col gap-2 h-[80px]">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-0.5 text-sm">Apply Time Reduction</h3>
                  <p className="text-xs text-gray-600">Reduce time to apply for a job by 53% with ApplyAI</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-600 mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-0.5 text-sm">Get access to best companies in just one click</h3>
                  <p className="text-xs text-gray-600">Saves 1.5 days of time every month</p>
                </div>
              </div>
            </div>
            {/* Coming Soon card */}
            <div className="flex-1 flex min-h-0">
              <div 
                className="rounded-3xl shadow-md relative overflow-hidden flex flex-col w-[85%] h-full bg-amber-50 border border-amber-100"
              >
                {/* Top Section - Abstract Visual */}
                <div className="relative h-[60%] bg-gradient-to-br from-pink-100 via-pink-50 to-amber-50 overflow-hidden">
                  {/* Circular Button with Star */}
                  <div className="absolute top-4 left-4 w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center z-10">
                    <Star className="w-5 h-5 text-white fill-white" />
                  </div>
                </div>
                
                {/* Bottom Section - Numbered List */}
                <div className="flex-1 flex flex-col pt-2">
                  <div className="px-4 pt-2.5 pb-2">
                    <h3 className="text-base font-bold text-black">Coming Soon</h3>
                  </div>
                  <div className="border-t border-amber-200 pt-3 px-4 pb-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-500">01/</span>
                      <span className="text-sm font-semibold text-gray-900">Resume Score</span>
                    </div>
                  </div>
                  <div className="border-t border-amber-200 pt-3 px-4 pb-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-500">02/</span>
                      <span className="text-sm font-semibold text-gray-900">Job Recommendations</span>
                    </div>
                  </div>
                  <div className="border-t border-amber-200 pt-3 px-4 pb-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-500">03/</span>
                      <span className="text-sm font-semibold text-gray-900">CPA & CTC Value</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Right Card - 40% width with Job Cards */}
    <motion.div 
      initial={{ x: 500, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ 
        duration: 0.8, 
        ease: [0.25, 0.1, 0.25, 1],
        delay: 0.3
      }}
      className="w-full lg:w-[40%] bg-gray-50 p-4 lg:p-5 flex flex-col rounded-3xl shadow-lg"
    >
      {/* Search Bar - Moved to right section */}
      <div className="relative w-full mb-4" ref={searchBarRef}>
        <div className="flex items-center">
          <div className="flex items-center gap-2 bg-white rounded-l-lg px-3 py-2 shadow-md flex-1">
            <Search className="size-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search roles..."
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleFindJob();
                }
              }}
              className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400 text-sm"
            />
          </div>
          <button
            onClick={handleFindJob}
            className="bg-blue-600 hover:bg-blue-500 px-4 py-2 text-white font-semibold text-sm transition-colors h-full border border-blue-700 border-l-0 rounded-r-lg shadow-md"
          >
            Search
          </button>
        </div>

        {/* Suggestions Dropdown */}
        {suggestions.length > 0 && (
          <div
            className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl mt-2 z-50 custom-scrollbar"
            style={{ maxHeight: '400px', overflowY: 'auto', width: '100%' }}
          >
            {suggestions.map((categoryGroup) => (
              <div key={categoryGroup.category}>
                <div className="px-6 py-4 bg-gray-100 sticky top-0">
                  <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">
                    {categoryGroup.category}
                  </h3>
                </div>
                <div className="pb-2">
                  {categoryGroup.roles.map((role) => (
                    <div
                      key={role}
                      className="px-6 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-150 border-b border-gray-100 last:border-b-0"
                      onClick={() => handleRoleSelect(role)}
                    >
                      <span className="text-gray-700 text-base">{role}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mini Job Cards with different colors - Matching image design */}
      <div className="grid grid-cols-2 gap-2 w-full flex-1">
        {[
          {
            company: "Yale New Haven Health",
            title: "Registered Nurse - YNHH",
            location: "Trumbull, Connecticut, United States",
            badges: ["Healthcare Jobs", "Mid level", "Full time", "On-site"],
            avatar: "Y",
            colorClass: "bg-blue-50"
          },
          {
            company: "Medzoomer",
            title: "Minneapolis MN - W2 Courier",
            location: "Minneapolis, MN, US",
            badges: ["Supply chain Jobs", "Mid level", "Full time", "On-site"],
            avatar: "M",
            colorClass: "bg-yellow-50"
          },
          {
            company: "WELLS FARGO BANK",
            title: "Branch Manager Waupun",
            location: "Fairwater, Wisconsin, United States",
            badges: ["Finance", "Mid level", "Full time", "On-site"],
            avatar: "W",
            colorClass: "bg-red-50"
          },
          {
            company: "Ashley Global Retail, LLC",
            title: "Maintenance Technician",
            location: "Guadalupe, Arizona, United States",
            badges: ["AI Jobs", "Mid level", "Full time", "On-site"],
            avatar: "A",
            colorClass: "bg-green-50"
          },
          {
            company: "Ashley Global Retail, LLC",
            title: "Maintenance Technician",
            location: "Guadalupe, Arizona, United States",
            badges: ["AI Jobs", "Mid level", "Full time", "On-site"],
            avatar: "A",
            colorClass: "bg-blue-50"
          },
          {
            company: "Ashley Global Retail, LLC",
            title: "Maintenance Technician",
            location: "Guadalupe, Arizona, United States",
            badges: ["AI Jobs", "Mid level", "Full time", "On-site"],
            avatar: "A",
            colorClass: "bg-yellow-50"
          }
          
        ].map((job, idx) => (
          <div
            key={idx}
            className={`relative rounded-lg p-3 shadow-md hover:shadow-lg transition-all flex flex-col cursor-pointer ${job.colorClass}`}
            onClick={() => navigate('/')}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
              <span className="text-[10px] text-gray-500 font-normal">8 days ago</span>
              <div className="w-7 h-7 rounded-full bg-gray-800 text-white text-xs flex items-center justify-center font-semibold">
                {job.avatar}
              </div>
            </div>

            {/* Content */}
            <div className="text-xs font-bold text-gray-900 leading-tight mb-1.5">
              {job.title}
            </div>
            <div className="text-[10px] text-gray-700 mb-2.5">{job.company}</div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-3">
              {job.badges.map((badge, badgeIdx) => (
                <span key={badgeIdx} className="text-[9px] px-1.5 py-0.5 rounded bg-gray-100 border border-gray-200 text-gray-700 font-normal">
                  {badge}
                </span>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-auto">
              <div className="text-[10px] text-gray-600 font-normal">
                {job.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  </div>
</motion.div>
            </div>
          </section>


          {/* Brands Slider Section */}
          <SlidingBrands small="Trusted by" title="Industry Leaders" />

          

          {/* Blue & White Collar Categories Section */}
          <section className="relative pt-24 pb-16 px-6 overflow-hidden">
            <div 
              className="absolute inset-0 bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100"
              style={{
                backgroundSize: '200% 200%',
                animation: 'gradientMove 15s ease infinite'
              }}
            ></div>
            <style>{`
              @keyframes gradientMove {
                0% {
                  background-position: 0% 50%;
                }
                50% {
                  background-position: 100% 50%;
                }
                100% {
                  background-position: 0% 50%;
                }
              }
            `}</style>
            <div className="max-w-6xl mx-auto relative z-10">
              {/* Top Row */}
              <div className="grid md:grid-cols-3 gap-4 pt-8 pb-4">
                {/* Left: Billboard/Ad Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl p-2 shadow-lg border border-blue-100"
                >
                  <div className="flex justify-center w-full mb-1">
                    <h3 className="text-xl font-bold text-gray-800">Features Coming Soon</h3>
                  </div>
                  <div className="relative rounded-xl h-56 overflow-hidden mb-1 w-full">
                    <div
                      className="flex h-full transition-transform duration-500 ease-in-out"
                      style={{
                        transform: `translateX(-${currentTextIndex * 100}%)`
                      }}
                    >
                      {featureImages.map((imageSrc, index) => (
                        <div
                          key={index}
                          className="h-full w-full flex-shrink-0 flex items-center justify-center px-4 overflow-hidden"
                        >
                          <img
                            src={imageSrc}
                            alt={`Feature ${index + 1}`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-1 justify-center">
                    {featureImages.map((_, index) => (
                      <div
                        key={index}
                        className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                          index === currentTextIndex ? 'bg-gray-800' : 'bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Middle: Date and Profile Cards (Stacked) */}
                <div className="flex flex-col gap-3 h-full">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-white rounded-2xl p-3 shadow-lg border border-gray-100 min-h-[92px] flex items-center justify-center"
                  >
                    <div className="flex items-center gap-3">
                      {['google.jpg', 'gs.jpg', 'apple.jpg', 'amazon.jpg', 'outlier.jpg', 'adidas.jpg'].map((logo, index) => (
                        <div
                          key={index}
                          className="w-9 h-9 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center"
                        >
                          <img
                            src={`/images/${logo}`}
                            alt={`Company logo ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex-1 flex flex-col"
                  >
                    <div className="flex-1 flex flex-col items-center justify-center relative h-full">
                      <img
                        src="/images/tick.png"
                        alt="Tick icon"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Right: App Screen Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white rounded-2xl p-2 shadow-lg border border-gray-100"
                >
                  <div className="flex justify-center w-full mb-1">
                    <div className="text-black text-xl font-bold">Features we have</div>
                  </div>
                  <div className="relative rounded-xl h-56 overflow-hidden mb-1 w-full">
                    <div
                      className="flex h-full transition-transform duration-500 ease-in-out"
                      style={{
                        transform: `translateX(-${currentAppImageIndex * 100}%)`
                      }}
                    >
                      {appImages.map((imageSrc, index) => (
                        <div
                          key={index}
                          className="h-full w-full flex-shrink-0 flex items-center justify-center overflow-hidden"
                        >
                          <img
                            src={imageSrc}
                            alt={`App screen ${index + 1}`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-1 justify-center">
                    {appImages.map((_, index) => (
                      <div
                        key={index}
                        className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                          index === currentAppImageIndex ? 'bg-gray-800' : 'bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Bottom Row */}
              <div className="grid md:grid-cols-3 gap-4">
                {/* Left: Review Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="bg-gray-50 rounded-2xl shadow-lg p-5 relative max-h-[179px]"
                >
                  {/* Dark Blue Banner */}
                  <div className="absolute top-0 left-0 bg-blue-900 rounded-tl-2xl rounded-br-2xl px-4 py-2 -ml-2 -mt-2 z-10">
                    <div className="text-white font-bold text-sm">Sample Name</div>
                    <div className="text-white text-xs opacity-90">Designation</div>
                  </div>
                  
                  {/* Profile Picture */}
                  <div className="absolute top-0 right-0 w-16 h-16 rounded-full border-4 border-white shadow-md overflow-hidden -mr-2 -mt-2 z-10">
                    <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                      <Users className="w-8 h-8 text-gray-500" />
                    </div>
                  </div>
                  
                  {/* Star Rating */}
                  <div className="flex gap-1 mt-12 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-5 h-5 ${star <= 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  
                  {/* Review Text */}
                  <div className="flex gap-3">
                    <div className="w-0.5 bg-gray-400 flex-shrink-0"></div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Found my dream job within weeks!<br />
                      The platform made job searching<br />
                      so much easier and efficient.
                    </p>
                  </div>
                </motion.div>

                {/* Middle: Promotional Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="rounded-2xl p-2 shadow-lg relative overflow-hidden max-h-[179px] flex flex-col justify-center items-center bg-cover bg-center"
                  style={{ backgroundImage: 'url(/images/wallpaper.jpg)' }}
                >
                  <div className="absolute inset-0 bg-white/30 rounded-2xl"></div>
                  <div className="relative z-10 flex flex-col items-center justify-center text-center">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">whats stopping you?</h3>
                    <Link
                      to="/"
                      className="bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors inline-block"
                    >
                      See jobs
                    </Link>
                  </div>
                  <div className="absolute bottom-0 right-0 w-16 h-16 bg-white/20 rounded-full -mr-8 -mb-8 z-0"></div>
                </motion.div>

                {/* Right: Review Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-gray-50 rounded-2xl shadow-lg p-4 relative max-h-[179px] flex flex-col"
                >
                  {/* Dark Blue Banner */}
                  <div className="absolute top-0 left-0 bg-blue-900 rounded-tl-2xl rounded-br-2xl px-4 py-2 -ml-2 -mt-2 z-10">
                    <div className="text-white font-bold text-sm">Sarah Johnson</div>
                    <div className="text-white text-xs opacity-90">HR Manager</div>
                  </div>
                  
                  {/* Profile Picture */}
                  <div className="absolute top-0 right-0 w-16 h-16 rounded-full border-4 border-white shadow-md overflow-hidden -mr-2 -mt-2 z-10">
                    <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                      <Users className="w-8 h-8 text-gray-500" />
                    </div>
                  </div>
                  
                  {/* Star Rating */}
                  <div className="flex gap-1 mt-12 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className={`w-5 h-5 ${star <= 5 ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  
                  {/* Review Text */}
                  <div className="flex gap-3">
                    <div className="w-0.5 bg-gray-400 flex-shrink-0"></div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Posting jobs has never been easier!<br />
                      Got my job listings live in minutes.<br />
                      The platform is incredibly user-friendly.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
          {/* Video Background Section */}
          <section className="relative w-full h-screen overflow-hidden">
            <style>{`
              video {
                -webkit-appearance: none !important;
                appearance: none !important;
              }
              video::-webkit-media-controls {
                display: none !important;
                opacity: 0 !important;
                pointer-events: none !important;
              }
              video::-webkit-media-controls-enclosure {
                display: none !important;
                opacity: 0 !important;
                pointer-events: none !important;
              }
              video::-webkit-media-controls-panel {
                display: none !important;
                opacity: 0 !important;
                pointer-events: none !important;
              }
              video::-webkit-media-controls-play-button {
                display: none !important;
                opacity: 0 !important;
                pointer-events: none !important;
                visibility: hidden !important;
                width: 0 !important;
                height: 0 !important;
              }
              video::-webkit-media-controls-pause-button {
                display: none !important;
                opacity: 0 !important;
                pointer-events: none !important;
                visibility: hidden !important;
                width: 0 !important;
                height: 0 !important;
              }
              video::-webkit-media-controls-start-playback-button {
                display: none !important;
                opacity: 0 !important;
                pointer-events: none !important;
                visibility: hidden !important;
                width: 0 !important;
                height: 0 !important;
              }
              video::-webkit-media-controls-overlay-play-button {
                display: none !important;
                opacity: 0 !important;
                pointer-events: none !important;
                visibility: hidden !important;
                width: 0 !important;
                height: 0 !important;
              }
              video::-webkit-media-controls-overlay-enclosure {
                display: none !important;
                opacity: 0 !important;
                pointer-events: none !important;
                visibility: hidden !important;
                width: 0 !important;
                height: 0 !important;
                max-width: 0 !important;
                max-height: 0 !important;
                position: absolute !important;
                left: -9999px !important;
                top: -9999px !important;
              }
              video::-webkit-media-controls-overlay {
                display: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
                pointer-events: none !important;
                width: 0 !important;
                height: 0 !important;
                max-width: 0 !important;
                max-height: 0 !important;
              }
              /* Hide any center overlay buttons */
              video::after,
              video::before {
                display: none !important;
                content: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
                width: 0 !important;
                height: 0 !important;
              }
              /* Hide any buttons in the video section */
              section button,
              section [role="button"],
              section [class*="play"],
              section [class*="pause"],
              section [class*="overlay"],
              section [class*="control"] {
                display: none !important;
                opacity: 0 !important;
                visibility: hidden !important;
                pointer-events: none !important;
                width: 0 !important;
                height: 0 !important;
                max-width: 0 !important;
                max-height: 0 !important;
                position: absolute !important;
                left: -9999px !important;
                top: -9999px !important;
              }
              video::-webkit-media-controls-current-time-display {
                display: none !important;
              }
              video::-webkit-media-controls-time-remaining-display {
                display: none !important;
              }
              video::-webkit-media-controls-timeline {
                display: none !important;
              }
              video::-webkit-media-controls-volume-slider {
                display: none !important;
              }
              video::-webkit-media-controls-mute-button {
                display: none !important;
              }
              video::-webkit-media-controls-fullscreen-button {
                display: none !important;
              }
            `}</style>
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              controls={false}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{ 
                outline: 'none', 
                WebkitAppearance: 'none',
                appearance: 'none'
              }}
            >
              <source src={jobletVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Optional overlay if needed for content readability */}
            <div className="absolute inset-0 bg-black/0"></div>
          </section>

          {/* Spacer with white background */}
          <div className="bg-white py-24"></div>

          {/* Process Section */}
          <section ref={processSectionRef} id="process" className="bg-white pt-24 pb-0 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 gap-16 items-start">
                {/* Left Column */}
                <div className="flex flex-col">
                  {/* Small heading */}
                  <div className="text-amber-600 text-sm font-medium mb-6">
                    // THE JOBLET PROCESS
                  </div>
                  
                  {/* Main heading - stacked */}
                  <h2 className="text-5xl md:text-6xl font-bold text-black mb-8 leading-tight">
                    <span className="block">Your Journey.</span>
                    <span className="block">Your Success.</span>
                    <span className="block">Your Future.</span>
                  </h2>
                  
                  {/* Description */}
                  <p className="text-lg text-black mb-12 max-w-md">
                    We're with you every step of the way until you find your perfect job opportunity.
                  </p>
                  
                  {/* Button */}
                  <Link 
                    to="/jobs" 
                    className="bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-700 transition-colors w-fit"
                  >
                    EXPLORE JOBS
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                {/* Right Column - Process Steps */}
                <div className="flex flex-col relative">
                  {/* Vertical line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>
                  
                  {/* Process Steps */}
                  <div className="space-y-12">
                    {/* Step 01 */}
                    <div className="flex gap-8 relative">
                      <div className="flex-shrink-0 w-16 flex items-start justify-center">
                        <span className="text-4xl font-bold text-gray-400">01</span>
                      </div>
                      <div className="flex-1 pt-2">
                        <h3 className="text-2xl font-bold text-black mb-3">KNOW YOU ARE NOT ALONE</h3>
                        <p className="text-black text-lg leading-relaxed">
                          You have Joblet with you in your job finding process. We're here to support you every step of the way.
                        </p>
                      </div>
                    </div>

                    {/* Step 02 */}
                    <div className="flex gap-8 relative">
                      <div className="flex-shrink-0 w-16 flex items-start justify-center">
                        <span className="text-4xl font-bold text-gray-400">02</span>
                      </div>
                      <div className="flex-1 pt-2">
                        <h3 className="text-2xl font-bold text-black mb-3">EXPLORE & DISCOVER</h3>
                        <p className="text-black text-lg leading-relaxed">
                          Scroll through jobs and blogs for updates. Apply to your dream company and discover opportunities that match your skills.
                        </p>
                      </div>
                    </div>

                    {/* Step 03 */}
                    <div className="flex gap-8 relative">
                      <div className="flex-shrink-0 w-16 flex items-start justify-center">
                        <span className="text-4xl font-bold text-gray-400">03</span>
                      </div>
                      <div className="flex-1 pt-2">
                        <h3 className="text-2xl font-bold text-black mb-3">APPLY WITH CONFIDENCE</h3>
                        <p className="text-black text-lg leading-relaxed">
                          Use our AI-powered tools to streamline your applications. Reduce time to apply by 53% and stand out to employers.
                        </p>
                      </div>
                    </div>

                    {/* Step 04 */}
                    <div className="flex gap-8 relative">
                      <div className="flex-shrink-0 w-16 flex items-start justify-center">
                        <span className="text-4xl font-bold text-gray-400">04</span>
                      </div>
                      <div className="flex-1 pt-2">
                        <h3 className="text-2xl font-bold text-black mb-3">LAND YOUR DREAM JOB</h3>
                        <p className="text-black text-lg leading-relaxed">
                          Get personalized job recommendations and connect with top companies. Your next opportunity is just one click away.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BLOGS Section */}
          <section className="pt-0 pb-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
              {/* BLOGS Title */}
              <div className="flex items-center justify-center py-16 relative">
                <motion.h1
                  initial={{ y: 400, opacity: 0 }}
                  animate={shouldAnimateBlogs ? { y: 0, opacity: 1 } : { y: 400, opacity: 0 }}
                  transition={{ 
                    duration: 1.2, 
                    ease: [0.25, 0.1, 0.25, 1],
                    delay: 0.1
                  }}
                  className="text-[60px] md:text-[90px] lg:text-[120px] font-black text-black tracking-tight"
                >
                  BLOGS
                </motion.h1>
              </div>

              {/* Three Blog Sections */}
              <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto border-t border-gray-300 pt-16">
                {/* Left Section */}
                <Link to="/blog">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col h-full border-r border-gray-300 pr-8 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <h3 className="text-2xl font-bold text-black mb-4">Job Market Insights</h3>
                    <p className="text-black mb-8 flex-1">
                      Stay updated with the latest trends, salary data, and market analysis to make informed career decisions.
                    </p>
                    {/* Simple line art graphic - document/paper */}
                    <div className="mb-8 flex items-center justify-center h-32">
                      <svg width="120" height="120" viewBox="0 0 120 120" className="stroke-black stroke-2 fill-none">
                        <rect x="20" y="20" width="80" height="100" rx="2" />
                        <line x1="30" y1="40" x2="90" y2="40" />
                        <line x1="30" y1="55" x2="90" y2="55" />
                        <line x1="30" y1="70" x2="70" y2="70" />
                        <line x1="30" y1="85" x2="80" y2="85" />
                      </svg>
                    </div>
                    <div className="border-2 border-black text-black px-6 py-3 rounded-lg font-semibold hover:bg-black hover:text-white transition-colors flex items-center gap-2 w-fit">
                      READ MORE
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </motion.div>
                </Link>

                {/* Middle Section */}
                <Link to="/blog">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex flex-col h-full border-r border-gray-300 pr-8 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <h3 className="text-2xl font-bold text-black mb-4">Career Tips</h3>
                    <p className="text-black mb-8 flex-1">
                      Learn expert strategies for resume building, interview preparation, and career advancement.
                    </p>
                    {/* Simple line art graphic - lightbulb/idea */}
                    <div className="mb-8 flex items-center justify-center h-32">
                      <svg width="120" height="120" viewBox="0 0 120 120" className="stroke-black stroke-2 fill-none">
                        <circle cx="60" cy="45" r="25" />
                        <path d="M 60 70 L 60 90" />
                        <path d="M 50 90 L 70 90" />
                        <path d="M 45 100 L 55 90" />
                        <path d="M 75 100 L 65 90" />
                      </svg>
                    </div>
                    <div className="border-2 border-black text-black px-6 py-3 rounded-lg font-semibold hover:bg-black hover:text-white transition-colors flex items-center gap-2 w-fit">
                      EXPLORE
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </motion.div>
                </Link>

                {/* Right Section */}
                <Link to="/blog">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="flex flex-col h-full cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <h3 className="text-2xl font-bold text-black mb-4">Industry News</h3>
                    <p className="text-black mb-8 flex-1">
                      Get the latest updates on hiring trends, company news, and industry developments that matter to your career.
                    </p>
                    {/* Simple line art graphic - newspaper/megaphone */}
                    <div className="mb-8 flex items-center justify-center h-32">
                      <svg width="120" height="120" viewBox="0 0 120 120" className="stroke-black stroke-2 fill-none">
                        <rect x="25" y="30" width="70" height="85" rx="2" />
                        <line x1="35" y1="50" x2="85" y2="50" />
                        <line x1="35" y1="65" x2="85" y2="65" />
                        <line x1="35" y1="80" x2="75" y2="80" />
                        <line x1="35" y1="95" x2="80" y2="95" />
                        <circle cx="60" cy="40" r="3" />
                      </svg>
                    </div>
                    <div className="border-2 border-black text-black px-6 py-3 rounded-lg font-semibold hover:bg-black hover:text-white transition-colors flex items-center gap-2 w-fit">
                      LEARN MORE
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </motion.div>
                </Link>
              </div>
            </div>
          </section>


        </div>

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          initialMode="register"
        />
      </div>
    </>
  );
}