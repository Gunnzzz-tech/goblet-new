import React from 'react';
import SEO from '../components/SEO';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-12">
      <SEO
        title="Privacy Policy"
        description="Read Joblet's Privacy Policy to understand how we collect, use, and protect your personal information."
      />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: January 13, 2026</p>
          
          <div className="prose prose-lg max-w-none">
            <div className="space-y-8 text-gray-700 leading-relaxed">
              
              {/* Section 1 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Information Collection</h2>
                <p className="mb-3">We collect information in the following ways:</p>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Information You Provide:</h3>
                    <p>
                      When you create an account, we collect personal details such as your name, email address, and any information you include in your profile, resume, or job postings. This data is stored securely in our Superbase database.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Information Collected Automatically:</h3>
                    <p>
                      As you browse, we collect standard log information through tools like Google Analytics. When you click on an external job application link, we collect anonymized click location data, which is stored on AWS.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Cookies and Tracking Technologies:</h3>
                    <p>
                      We use cookies and similar technologies, as detailed in our Cookie Policy, which may include advertising pixels from platforms like Google and Meta on certain pages.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 2 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Use of Information</h2>
                <p className="mb-2">Your information is used to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide, operate, and maintain the core functionality of the Platform.</li>
                  <li>Facilitate connections between job seekers and employers.</li>
                  <li>Send you administrative messages and, with your consent, job suggestion emails.</li>
                  <li>Analyze platform usage and click-through rates to improve our service.</li>
                  <li>Detect and prevent fraudulent or bot activity to ensure platform security.</li>
                </ul>
              </section>

              {/* Section 3 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Sharing of Information</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">With Other Users:</h3>
                    <p>
                      Your profile and application information are visible to Employers when you apply. Job listings are publicly visible.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">With Service Providers:</h3>
                    <p>
                      We engage trusted third-party providers for hosting (Vercel), data storage (Superbase, AWS), and analytics (Google Analytics). These partners access data only to perform tasks under strict contractual obligations.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">For Legal Compliance:</h3>
                    <p>
                      We may disclose information if required to do so by law or in response to valid legal process.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">We Do Not Sell Data:</h3>
                    <p>
                      Joblet.ai does not sell your personal information to third-party advertisers or data brokers.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 4 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Data Security</h2>
                <p>
                  We implement industry-standard administrative, technical, and physical safeguards designed to protect your data. Your information is stored within our secure Superbase database and AWS infrastructure. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </section>

              {/* Section 5 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Your Rights and Choices</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Marketing Communications:</h3>
                    <p>
                      You may opt-out of receiving promotional or job suggestion emails by following the unsubscribe link provided in every such email.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Access and Deletion:</h3>
                    <p>
                      You can request to access, correct, or delete the personal information we hold about you by contacting us.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Cookie Controls:</h3>
                    <p>
                      You can manage your cookie preferences through your browser settings or the consent banner on our site.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 6 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. International Data Transfers</h2>
                <p>
                  Your information may be transferred to and processed in countries other than your own. We ensure such transfers are protected by appropriate safeguards under data protection laws.
                </p>
              </section>

              {/* Section 7 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Policy Updates</h2>
                <p>
                  We may update this Privacy Policy periodically. We will notify you of any material changes by posting the new policy on this page and updating the "Last Updated" date.
                </p>
              </section>

              {/* Section 8 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Contact Us</h2>
                <p className="mb-2">
                  If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:
                </p>
                <div className="space-y-1 ml-4">
                  <p>
                    <strong>Email:</strong> <a href="mailto:support@joblet.com" className="text-blue-600 hover:text-blue-800 underline">support@joblet.com</a>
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
