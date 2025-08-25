// Home Page
import React from "react";

export default function Home() {
  return (
    <>
      <div className="flex items-center justify-center">
        <section className="bg-white py-12 px-6 flex items-center justify-center">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-md">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Your Response is <span className="text-purple-600">Fast</span>,{" "}
                <br />
                <span className="text-purple-600">Customers</span> are Getting
                Closer
              </h2>
              <p className="text-gray-600 mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>
              <button className="bg-purple-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-purple-700 transition">
                Start your 14 Day Free Trial Today!
              </button>
            </div>

            <div className="grid grid-cols gap-6 items-center">
              <div className="col-span-2">
                <div className="relative">
                  <div className="absolute -top-6 left-4 bg-white p-4 rounded-lg shadow-md">
                    <p className="text-purple-600 font-medium">
                      Create a customizable dashboard
                    </p>
                    <p className="text-gray-500 text-sm">
                      Lorem ipsum dolor sit amet consectetur.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <img
                  src="./img_top.png"
                  alt="Teamwork"
                  className="rounded-lg shadow-lg"
                />
              </div>

              <div className="relative"></div>
            </div>
          </div>
        </section>
      </div>

      <div className="flex items-center justify-center">
        <section className="bg-purple-600 text-white py-16 px-6">
          <div className="p-20">
            <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl font-bold mb-6">
                  Drive efficiency across all departments
                </h1>
                <p className="text-lg mb-8">
                  SDLC streamlines work processes for maximum efficiency,
                  empowering teams across all departments to collaborate, manage
                  projects, drive strategic initiatives, and achieve goals.
                </p>
                <h2 className="text-2xl font-bold mb-4">
                  Deliver on business outcomes faster
                </h2>
                <p className="text-lg mb-8">
                  Align strategy with execution to accelerate delivery. Access
                  instant insights and real-time dashboards that support
                  data-led decisions and Agile leadership.
                </p>
                <div className="bg-white text-purple-600 p-6 rounded-lg shadow-lg">
                  <blockquote className="text-lg italic mb-4">
                    "With SDLC, I am able to track and monitor all of my
                    projects in one place. If asked about one of my projects, I
                    can instantly go into SDLC and give them an update within 30
                    seconds."
                  </blockquote>
                  <p className="font-bold">Louis Holmes, Project Manager,</p>
                  <p>Company Name</p>
                </div>
              </div>

              <div className="relative">
                <img
                  src="./img_laptop.png"
                  alt="Laptop with dashboard"
                  className="relative z-10 rounded-lg"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-purple-700 opacity-50 rounded-lg z-0"></div>
              </div>
            </div>

            <div className="text-center mt-12">
              <button className="bg-white text-purple-600 px-6 py-3 rounded-full text-lg font-bold shadow-lg hover:bg-gray-100">
                Subscribe to get access
              </button>
            </div>
          </div>
        </section>
      </div>

      <section className="bg-white py-16 px-6">
        <div className="p-20">
          <div className="container mx-auto text-center space-y-6">
            <h1 className="text-3xl font-bold">
              The Most Versatile Work Management Platform™
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Maximize your team’s performance, accelerate growth, and improve
              customer experience with unique and extensive customization
              features that make work seamless for any team or department.
            </p>

            <div className="flex justify-center gap-8 text-purple-600 text-sm font-semibold mt-8">
              <button className="border-b-2 border-purple-600 pb-2">
                Views
              </button>
              <button className="hover:text-purple-800">
                Automation and AI
              </button>
              <button className="hover:text-purple-800">Dashboard</button>
            </div>
          </div>

          <div className="container mx-auto mt-12 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h3 className="text-gray-400 uppercase tracking-wide">
                Work Views
              </h3>
              <h2 className="text-2xl font-bold">A range of views</h2>
              <p className="text-gray-600">
                Visibility is mission critical for project management, but
                everyone digests information differently. That’s why we provide
                a range of views so you can visualize project progress, adjust
                resources quickly, and keep stakeholders informed. Try our
                industry-leading{" "}
                <span className="text-purple-600 underline">SDLC methods</span>{" "}
                and easy-to-use{" "}
                <span className="text-purple-600 underline">Kanban boards</span>
                .
              </p>
              <a
                href="#"
                className="text-purple-600 font-semibold hover:underline"
              >
                Learn More →
              </a>
            </div>

            <div className="relative">
              <div className="bg-purple-100 rounded-full absolute -top-10 -left-10 w-48 h-48 z-0"></div>
              <div className="relative z-10">
                <img
                  src="./Group_tab.png"
                  alt="Work Views"
                  className="shadow-lg rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-purple-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-purple-700">
              Start your 14 Day Free Trial Today!
            </button>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-6">
        <div className="p-20">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold">
              Your all-in-one solution for every team
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              Every day, Wrike eliminates inefficiencies for 2.4 million people.
              Imagine what you could do with 360° visibility, seamless
              collaboration, and time-saving automation.
            </p>
          </div>

          <div className="flex justify-center items-center gap-8 border-b-2 border-gray-200 pb-4 mb-8">
            <button className="text-gray-600 hover:text-purple-600">
              Project Management Office
            </button>
            <button className="text-purple-600 border-b-2 border-purple-600 pb-1 font-semibold">
              IT and Engineering
            </button>
            <button className="text-gray-600 hover:text-purple-600">
              Product Management
            </button>
          </div>

          <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">IT and Engineering</h2>
              <p className="text-gray-600">
                Wrike helps IT ops, software engineers, and more streamline,
                manage, and automate service requests to deliver better work
                faster than ever.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="text-purple-600 text-lg">✔</span>
                  <p>
                    Automate routine IT processes to accelerate time-consuming
                    manual tasks
                  </p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-purple-600 text-lg">✔</span>
                  <p>
                    Manage sprints, support tickets, and security approvals with
                    custom fields and workflows
                  </p>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-purple-600 text-lg">✔</span>
                  <p>
                    Execute sprints, maintain continuous momentum, and unify
                    communication in one source of truth
                  </p>
                </li>
              </ul>
            </div>

            <div className="relative">
              <div className="bg-purple-100 rounded-full absolute -top-12 -left-12 w-48 h-48"></div>
              <div className="relative z-10">
                <img
                  src="./img3.png"
                  alt="IT and Engineering"
                  className="shadow-lg rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <h2 className="text-2xl font-bold">
              Jump-start projects with preferable SDLC method
            </h2>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto">
              Start your project and choose your own SDLC methodology also get
              AI suggested methodology
            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-8">
              {[
                "Agile",
                "Waterfall",
                "Lean Six Sigma",
                "Iteration",
                "Spiral",
                "V-shaped",
              ].map((method, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center bg-purple-100 text-purple-600 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-purple-200 transition"
                >
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="p-20">
        <section className="bg-purple-900 text-white py-12 px-6 rounded-lg">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-lg">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                SDLC’s AI features make work flow better
              </h2>
              <p className="text-gray-300 mb-6">
                SDLC’s award-winning Work Intelligence® engine is purpose-built
                for work, helping organizations manage complex cross-functional
                workflows, reduce manual tasks, and focus on their most
                important work.
              </p>
              <button className="bg-purple-200 text-purple-900 font-semibold px-6 py-3 rounded-full hover:bg-purple-300 transition">
                Learn more
              </button>
            </div>

            <div className="relative">
              <div className="bg-purple-700 rounded-lg p-6 shadow-lg relative">
                <img
                  src="./AI_img.png"
                  alt="AI Features"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute top-2 left-2 w-10 h-10 border-2 border-purple-500 rounded-lg"></div>
              <div className="absolute -top-6 -right-6 w-16 h-16 border-2 border-yellow-500 rounded-lg"></div>
              <div className="absolute bottom-4 -left-4 w-6 h-6 bg-yellow-400 rounded-full"></div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
