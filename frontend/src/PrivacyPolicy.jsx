import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-3">1. Information We Collect</h2>
          <p className="text-gray-700">
            We collect information that you provide directly to us, including when you:
          </p>
          <ul className="list-disc ml-6 mt-2">
            <li>Create an account</li>
            <li>Use our services</li>
            <li>Contact us for support</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">2. How We Use Your Information</h2>
          <p className="text-gray-700">
            We use the information we collect to:
          </p>
          <ul className="list-disc ml-6 mt-2">
            <li>Provide and maintain our services</li>
            <li>Improve and personalize your experience</li>
            <li>Communicate with you about our services</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">3. Data Protection</h2>
          <p className="text-gray-700">
            We implement appropriate security measures to protect your personal information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">4. Contact Us</h2>
          <p className="text-gray-700">
            If you have any questions about this Privacy Policy, please contact us at:
            <br />
            Email: privacy@yourcompany.com
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy; 