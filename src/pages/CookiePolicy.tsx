import React from 'react';
import SEO from '../components/SEO';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-12">
      <SEO
        title="Cookie Policy"
        description="Read Joblet's Cookie Policy to understand how we use cookies and similar tracking technologies on our website."
      />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Cookie Policy for Joblet.ai</h1>
          <p className="text-gray-600 mb-8">Last updated: January 13, 2026</p>
          
          <div className="prose prose-lg max-w-none">
            <div className="space-y-8 text-gray-700 leading-relaxed">
              
              {/* Section 1 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
                <p>
                  This Cookie Policy explains how Joblet.ai ("we," "us," or "our") uses cookies and similar tracking technologies on our website (joblet.ai). By using our site, you consent to the use of cookies as described in this policy.
                </p>
              </section>

              {/* Section 2 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. What Are Cookies?</h2>
                <p>
                  Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and to provide information to the site owners. We also use pixels (or web beacons), which are transparent image files used to monitor site activity.
                </p>
              </section>

              {/* Section 3 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Purpose of Using Cookies</h2>
                <p>
                  We use cookies for several essential purposes: to ensure the basic functionality of our website, to understand how visitors interact with our Platform through analytics, and to support our advertising activities to reach relevant audiences.
                </p>
              </section>

              {/* Section 4 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Categories of Cookies We Use</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Essential Cookies:</h3>
                    <p>
                      These cookies are strictly necessary for the website to function and cannot be switched off. They enable core features such as page navigation and access to secure areas. They are usually set in response to your actions, such as logging in or filling in forms.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Performance and Analytics Cookies:</h3>
                    <p>
                      These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us know which pages are the most and least popular. A key tool we use for this is Google Analytics.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Advertising and Targeting Cookies:</h3>
                    <p>
                      These cookies may be set through our site by our advertising partners, such as Google or Meta (Facebook). They may be used to build a profile of your interests and show you relevant advertisements on other sites. They work by uniquely identifying your browser and device.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 5 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Managing Your Cookie Preferences</h2>
                <p className="mb-3">You have the right to decide whether to accept or reject non-essential cookies.</p>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Consent Banner:</h3>
                    <p>
                      On your first visit to our website, a cookie consent banner will allow you to accept or decline the use of analytics and advertising cookies.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Browser Controls:</h3>
                    <p>
                      You can set or amend your web browser controls to accept or refuse cookies. Most browsers automatically accept cookies, but you can usually modify your setting to decline them. If you choose to disable cookies, some parts of our site may not function correctly.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-gray-900 mb-2">Third-Party Opt-Outs:</h3>
                    <p>
                      You can opt-out of having your data used by Google Analytics by downloading and installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">Google Analytics Opt-out Browser Add-on</a>. For personalized ads from other companies, you can visit <a href="https://www.youradchoices.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">YourAdChoices</a>.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 6 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Updates to This Policy</h2>
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in technology, regulation, or our services. We will post any changes on this page and update the "Last Updated" date.
                </p>
              </section>

              {/* Section 7 */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Contact Information</h2>
                <p className="mb-2">
                  For further questions about our use of cookies, please contact us at:
                </p>
                <div className="ml-4">
                  <p>
                    <strong>Email:</strong> <a href="mailto:support@joblet.com" className="text-blue-600 hover:text-blue-800 underline">support@joblet.com</a>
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
