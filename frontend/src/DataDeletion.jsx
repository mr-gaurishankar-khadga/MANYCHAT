import React from 'react';

const DataDeletion = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Data Deletion Instructions</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-3">How to Request Data Deletion</h2>
          <p className="text-gray-700">
            To request the deletion of your personal data, please follow these steps:
          </p>
          <ol className="list-decimal ml-6 mt-2">
            <li>Log into your account</li>
            <li>Go to Account Settings</li>
            <li>Click on "Delete Account"</li>
            <li>Follow the confirmation steps</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">What Happens After Deletion</h2>
          <p className="text-gray-700">
            After you request data deletion:
          </p>
          <ul className="list-disc ml-6 mt-2">
            <li>Your account will be deactivated immediately</li>
            <li>Your personal data will be permanently deleted within 30 days</li>
            <li>You will receive a confirmation email once the process is complete</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Contact Support</h2>
          <p className="text-gray-700">
            If you need assistance with the data deletion process, please contact our support team at:
            <br />
            Email: support@yourcompany.com
          </p>
        </section>
      </div>
    </div>
  );
};

export default DataDeletion; 