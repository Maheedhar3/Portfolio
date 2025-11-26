import React from 'react';

const experiences = [
  {
    role: "Full Stack Web Developer Virtual Intern",
    company: "Edu Skills",
    period: "(Nov)2024 - (Jan)2025",
    description: [
      "Technologies Used: HTML, CSS, JavaScript (Basic), Backend Concepts, Database Fundamentals",
      "Designed and developed a responsive product webpage using semantic HTML, CSS, and basic JavaScript.",
      "Applied UI/UX principles to create an intuitive and user-friendly layout",
      "Demonstrated understanding of backend concepts and data handling through simulated use cases.",
      "Gained practical experience in full-stack development and modern web best practices during the internship."
    ]
  },
  {
    role: "RPA Developer Virtual intern",
    company: "Edu Skills",
    period: "(Apr)2024 - (Jun)2024",
    description: [
      "Technologies Used: UiPath, Power Automate, Excel, Outlook, OCR (Tesseract/Document Understanding)",
      "Designed and implemented an end-to-end RPA solution to automate invoice processing from email retrieval to data entry and validation.",
      "Built workflows to extract invoice data using OCR, validate against business rules, and enter records into an internal database or ERP system.",
      "Included exception handling, email notifications for failed entries, and logging for audit purposes.",
      "Improved processing speed and accuracy while reducing manual workload and operational errors."
    ]
  }
];

const ExperienceApp = () => {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-8 sticky top-0 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm pb-4 border-b border-gray-200 dark:border-gray-700">
        Work History
      </h2>
      <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
        {experiences.map((exp, index) => (
          <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            {/* Dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-gray-900 bg-slate-300 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                 <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">{exp.role}</h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">{exp.company}</p>
                 </div>
                 <time className="text-sm text-gray-500 dark:text-gray-400 font-mono mt-1 sm:mt-0">{exp.period}</time>
              </div>
              <ul className="list-disc list-outside ml-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceApp;
