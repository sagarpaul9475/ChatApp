import React from "react";

const Features = () => {
  return (
    <section className="bg-gray-900 text-white">
      <div className="py-8 px-4 mx-auto max-w-7xl sm:py-16">
        
        {/* Heading */}
        <div className="max-w-3xl mb-8 lg:mb-16">
          <h2 className="mb-4 text-4xl tracking-tight font-extrabold">
            Designed for business teams like yours
          </h2>
          <p className="sm:text-xl text-gray-400">
            Here at Swift we focus on markets where technology, innovation,
            and capital can unlock long-term value and drive economic growth.
          </p>
        </div>

        {/* Grid */}
        <div className="space-y-8 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-12 md:space-y-0">
          
          {/* Feature 1 */}
          <div>
            <div className="flex justify-center items-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M3 3h14v2H3zM3 7h14v2H3zM3 11h14v2H3z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold">Marketing</h3>
            <p className="text-gray-400">
              Plan, create, and launch campaigns while collaborating seamlessly 
              with your team to hit your marketing goals every month.
            </p>
          </div>

          {/* Feature 2 */}
          <div>
            <div className="flex justify-center items-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 2L3 7l7 5 7-5-7-5z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold">Legal</h3>
            <p className="text-gray-400">
              Protect your organization with structured workflows and 
              permissions designed for compliance and security.
            </p>
          </div>

          {/* Feature 3 */}
          <div>
            <div className="flex justify-center items-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M6 6h8v8H6z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold">
              Business Automation
            </h3>
            <p className="text-gray-400">
              Automate tasks, send notifications, and streamline workflows 
              with powerful integrations and templates.
            </p>
          </div>

          {/* Feature 4 */}
          <div>
            <div className="flex justify-center items-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold">Finance</h3>
            <p className="text-gray-400">
              Manage financial operations efficiently with tools designed 
              for budgeting, audits, and reporting.
            </p>
          </div>

          {/* Feature 5 */}
          <div>
            <div className="flex justify-center items-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M4 4h12v12H4z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold">
              Enterprise Design
            </h3>
            <p className="text-gray-400">
              Craft beautiful experiences with real-time collaboration 
              across your entire organization.
            </p>
          </div>

          {/* Feature 6 */}
          <div>
            <div className="flex justify-center items-center mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 3l3 6h-6l3-6z" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold">Operations</h3>
            <p className="text-gray-400">
              Keep everything running smoothly with efficient workflows 
              tailored for high-performing teams.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;