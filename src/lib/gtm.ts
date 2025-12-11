export const gtm = {
    // Track pageviews
    trackPageView: (url: string, title: string) => {
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'pageview',
          page: { url, title },
        });
      }
    },
    
    // Track job events
    trackJobApply: (jobId: string, jobTitle: string, company: string) => {
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'job_apply',
          job_id: jobId,
          job_title: jobTitle,
          job_company: company,
          event_category: 'Jobs',
          event_label: 'Apply',
        });
      }
    },
    
    // Track search events
    trackJobSearch: (keyword: string, resultsCount: number) => {
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'job_search',
          search_term: keyword,
          results_count: resultsCount,
          event_category: 'Search',
          event_label: 'Job Search',
        });
      }
    },
    
    // Track filter usage
    trackFilter: (filterType: string, filterValue: string | string[]) => {
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'filter_used',
          filter_type: filterType,
          filter_value: Array.isArray(filterValue) ? filterValue.join(',') : filterValue,
          event_category: 'Filter',
        });
      }
    },
    
    // Track authentication events
    trackAuth: (action: 'login' | 'logout' | 'signup') => {
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'auth_action',
          auth_action: action,
          event_category: 'Authentication',
        });
      }
    },
  };