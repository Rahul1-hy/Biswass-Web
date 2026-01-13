const TermsAndConditions = () => {
  return (
    <section className="w-full bg-white py-10 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* PAGE TITLE */}
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2 text-center">
          Terms & Conditions
        </h1>

        <p className="text-sm text-gray-500 mb-10 text-center">
          Please read these Terms & Conditions carefully before using our services.
        </p>

        {/* CONTENT */}
        <div className="space-y-10 text-gray-700 leading-relaxed text-[15px]">

          {/* 1. Introduction */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              1. Introduction
            </h2>
            <p>
              Welcome to the website of <strong>BISWASS IT SERVICES PRIVATE LIMITED</strong>
              (also known as BISWASS IT SERVICES PVT. LTD. / Biswass IT Services),
              operating under the brand name <strong>BISWASS</strong>.
              By using our website or services, you agree to these Terms & Conditions.
            </p>
          </section>

          {/* 2. Company Information */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              2. Company Information
            </h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>
                Regd. Office: Prop No-332, Basement Floor, Gali No-6, Mohan Park,
                West Guru Angad Nagar, Laxmi Nagar, East Delhi – 110092, India.
              </li>
              <li>CIN: U62013DL2025PTC444236</li>
              <li>GST No: 07AANCB3369D1ZM</li>
              <li>Email: info@biswass.com</li>
              <li>Telephone: +91 99536 94627</li>
            </ul>
          </section>

          {/* 3. Scope of Services */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              3. Scope of Services
            </h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Software design, development & support</li>
              <li>Cloud, web, and mobile solutions</li>
              <li>System integration & IT consultancy</li>
              <li>Business and startup advisory</li>
              <li>Educational & industrial IT training</li>
            </ul>
          </section>

          {/* 4. User Responsibilities */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              4. User Responsibilities
            </h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Provide accurate and lawful information</li>
              <li>Avoid illegal or unauthorized use</li>
              <li>Consent to electronic communication</li>
            </ul>
          </section>

          {/* 5. Intellectual Property */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              5. Intellectual Property
            </h2>
            <p>
              All content on this website is the property of
              BISWASS IT SERVICES PRIVATE LIMITED.
              Unauthorized reproduction or use is prohibited.
            </p>
          </section>

          {/* 6. Payments */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              6. Payment & Refunds
            </h2>
            <p>
              Payments must comply with invoicing or online terms.
              Refunds are governed by service agreements and applicable Indian laws.
            </p>
          </section>

          {/* 7. Liability */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              7. Service Availability & Liability
            </h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>We aim for high availability and best practices.</li>
              <li>No liability for outages or data loss beyond our control.</li>
            </ul>
          </section>

          {/* 8. Changes */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              8. Changes & Termination
            </h2>
            <p>
              BISWASS reserves the right to update these Terms at any time.
              Continued use constitutes acceptance.
            </p>
          </section>

          {/* 9. Governing Law */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              9. Governing Law
            </h2>
            <p>
              These Terms are governed by Indian law.
              Jurisdiction lies exclusively with Delhi courts.
            </p>
          </section>

          {/* 10. Contact */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              10. Contact
            </h2>
            <ul className="list-disc ml-6 space-y-1 text-sm">
              <li>Email: info@biswass.com</li>
              <li>Phone: +91 99536 94627</li>
              <li>
                Address: Prop No-332, Basement Floor, Mohan Park,
                Laxmi Nagar, Delhi – 110092
              </li>
            </ul>
          </section>

        </div>
      </div>
    </section>
  );
};

export default TermsAndConditions;
