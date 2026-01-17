import React from 'react';
import SEO from '../components/SEO';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-12">
      <SEO
        title="Terms of Service"
        description="Read Joblet's Terms of Service to understand the rules and regulations for using our platform."
      />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-gray-600 mb-8">Last updated: January 13, 2026</p>
          
          <div className="prose prose-lg max-w-none">
            <div className="space-y-8 text-gray-700 leading-relaxed">
              
              {/* Section 1 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using the Joblet.ai website ("the Platform"), you acknowledge that you have read, understood, and agree to be legally bound by these Terms of Service ("Terms"). If you do not agree with any part of these Terms, you must not use the Platform.
                </p>
              </section>

              {/* Section 2 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Description of Service</h2>
                <p>
                  Joblet.ai operates as a neutral online platform designed to connect job seekers with potential employers. The Platform hosts job listings that are created solely by third-party companies ("Employers"). Joblet.ai does not create, screen, or endorse individual job listings and is not a party to any employment, contract, or other relationship that may arise between users.
                </p>
              </section>

              {/* Section 3 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Accounts and Conduct</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Registration:</h3>
                    <p>
                      To access certain features, such as posting a job, you may be required to create an account. You agree to provide accurate and complete information and to keep this information updated.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Prohibited Activities:</h3>
                    <p className="mb-2">You must not use the Platform to:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Post fake, fraudulent, misleading, or illegal job listings.</li>
                      <li>Engage in any form of automated bot activity, data scraping, or actions intended to disrupt the Platform's operations.</li>
                      <li>Infringe upon the intellectual property or privacy rights of others.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Content Ownership:</h3>
                    <p>
                      Users retain all ownership rights to the content they submit, such as job descriptions, resumes, or blog posts. By submitting content, you grant Joblet.ai a worldwide, non-exclusive license to use, display, and distribute that content for the purpose of operating the Platform.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 4 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Job Listings and Applications</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Employer Responsibility:</h3>
                    <p>
                      Employers are solely responsible for the content, accuracy, and legality of their job postings. Joblet.ai acts as a passive host and does not verify the authenticity of every listing.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Application Process:</h3>
                    <p>
                      The Platform may direct you to an Employer's own website to complete a job application. Joblet.ai tracks anonymized click location data for these outbound links for internal analytics. All hiring decisions and subsequent communication are strictly between the Job Seeker and the Employer.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">No Endorsement or Guarantee:</h3>
                    <p>
                      Joblet.ai does not guarantee the availability of jobs, the suitability of candidates, or the outcome of any application process.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 5 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Termination and Account Suspension</h2>
                <p>
                  Joblet.ai reserves the right to suspend or terminate any user account immediately if we believe, in our sole discretion, that you have violated these Terms. Grounds for suspension include posting fake jobs or engaging in bot activity. Users may appeal a suspension by contacting us at <a href="mailto:support@joblet.com" className="text-blue-600 hover:text-blue-800 underline">support@joblet.com</a>.
                </p>
              </section>

              {/* Section 6 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Limitation of Liability</h2>
                <p>
                  To the maximum extent permitted by applicable law, Joblet.ai and its service providers shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of or inability to use the Platform, including but not limited to damages related to job listings, employment decisions, or data loss.
                </p>
              </section>

              {/* Section 7 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law principles.
                </p>
              </section>

              {/* Section 8 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Contact Information</h2>
                <p className="mb-2">
                  For any questions regarding these Terms of Service, please contact us at:
                </p>
                <div className="space-y-1 ml-4">
                  <p>
                    <strong>Email:</strong> <a href="mailto:legal@joblet.com" className="text-blue-600 hover:text-blue-800 underline">legal@joblet.com</a>
                  </p>
                  <p>
                    <strong>Address:</strong> Joblet, 101 Jefferson Drive, 1st Floor, Menlo Park, California 94025, USA.
                  </p>
                </div>
              </section>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
