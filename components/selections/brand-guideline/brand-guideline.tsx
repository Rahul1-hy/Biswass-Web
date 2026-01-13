import ZipDownloadButton from "../common/Download";
import DownloadButton from "../common/Download";

const PrivacyPolicy = () => {
  return (
    <section className="w-full bg-white py-10 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* PAGE TITLE */}
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 text-center">
          Brand Guidelines
        </h1>

        <p className="text-sm text-gray-500 mb-10 text-center">
          This Privacy Policy explains how BISWASS IT SERVICES PRIVATE LIMITED
          collects, uses, and protects your personal information, including our
          Cookie Policy.
        </p>

        {/* CONTENT */}
        <div className="space-y-10 text-gray-700 leading-relaxed text-[15px]">

          {/* 1. Information We Collect */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              1. Information We Collect
            </h2>
            <p>
              We collect information you provide directly (such as contact forms,
              account details, and support requests) and information collected
              automatically (such as usage data, device, and browser information).
            </p>
          </section>

          {/* 2. How We Use Information */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              2. How We Use Information
            </h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>To provide, operate, and maintain our services</li>
              <li>To communicate with you and respond to requests</li>
              <li>To analyze usage and improve our website and offerings</li>
              <li>For security, fraud prevention, and legal compliance</li>
            </ul>
          </section>

          {/* 3. Sharing & Disclosure */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              3. Sharing & Disclosure
            </h2>
            <p>
              We do not sell personal data. Information may be shared with
              trusted service providers, partners, or when required by law.
              Appropriate contractual and technical safeguards are applied.
            </p>
          </section>

          {/* 4. Data Security */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              4. Data Security
            </h2>
            <p>
              We implement reasonable technical and organizational measures
              to protect your data. However, no system is completely secure.
              If you suspect a breach, please contact us immediately.
            </p>
          </section>

          {/* 5. Your Rights */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              5. Your Rights
            </h2>
            <p>
              Subject to applicable laws, you may have rights to access,
              correct, delete, or restrict processing of your personal data.
              Contact us to exercise these rights.
            </p>
          </section>

          {/* 6. Data Retention */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              6. Data Retention
            </h2>
            <p>
              Personal data is retained only as long as necessary for the
              purposes described or as required by law.
            </p>
          </section>

          {/* 7. Cookie Policy */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              7. Cookie Policy
            </h2>
            <p className="mb-2">
              We use cookies and similar technologies to operate our website,
              remember preferences, analyze traffic, and support advertising.
            </p>
            <ul className="list-disc ml-6 space-y-1">
              <li><strong>Essential:</strong> Required for core functionality</li>
              <li><strong>Performance & Analytics:</strong> Understand site usage</li>
              <li><strong>Functional:</strong> Store preferences and settings</li>
              <li><strong>Advertising:</strong> Deliver personalized ads</li>
            </ul>
            <p className="mt-3">
              You may manage cookies through your browser settings.
              Disabling cookies may affect functionality.
              For cookie-related requests, email{" "}
              <a
                href="mailto:info@biswass.com"
                className="text-blue-700 underline"
              >
                info@biswass.com
              </a>.
            </p>
          </section>

          {/* 8. Third-Party Services */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              8. Third-Party Services
            </h2>
            <p>
              We use third-party services such as analytics, hosting, and
              payment processors. These providers process data under their
              own privacy policies.
            </p>
          </section>

          {/* 9. Policy Updates */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              9. Changes to This Policy
            </h2>
            <p>
              This policy may be updated periodically. Changes will be posted
              with an effective date. Continued use indicates acceptance.
            </p>
          </section>

          {/* 10. Contact */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              10. Contact
            </h2>
            <ul className="list-disc ml-6 space-y-1 text-sm">
              <li>
                Email:{" "}
                <a
                  href="mailto:info@biswass.com"
                  className="text-blue-700 underline"
                >
                  info@biswass.com
                </a>
              </li>
              <li>Phone: +91 99536 94627</li>
              <li>
                Address: Prop No-332, Basement Floor, Mohan Park,
                Laxmi Nagar, East Delhi – 110092, India
              </li>
            </ul>
          </section>
          <div className="flex justify-center gap-3">
                <ZipDownloadButton
  href="/guideline/xyz.zip"
  label="Download Brand Guideline & Logo"
  fileName="BrandGuideline&Logo.zip"
/>
          </div>


 

        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
