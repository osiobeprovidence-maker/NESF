export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">About NESF</h1>
        
        <div className="bg-white border border-slate-200 p-8 md:p-12 shadow-sm rounded-sm prose prose-slate prose-lg max-w-none">
          <p className="lead text-xl text-slate-600 font-medium mb-8">
            The Nigeria Esports Federation (NESF) is the governing body for competitive gaming across the Federal Republic of Nigeria.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Our Mission</h2>
          <p>
            To build a robust, inclusive, and sustainable esports ecosystem that empowers Nigerian gamers to compete on the global stage, while fostering community, education, and career opportunities in the digital economy.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Core Objectives</h2>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>Regulation & Governance:</strong> Establish standard rules, codes of conduct, and fair play regulations for tournaments.</li>
            <li><strong>Infrastructure:</strong> Build the digital and physical infrastructure necessary for professional esports.</li>
            <li><strong>Talent Development:</strong> Identify, nurture, and promote Nigerian esports talent internationally.</li>
            <li><strong>Community Building:</strong> Support state associations, university leagues, and grassroots communities.</li>
          </ul>

          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Structure</h2>
          <p>
            NESF operates at both the national and state levels, with dedicated associations across the 36 states and the Federal Capital Territory. We collaborate with tournament organizers, clubs, schools, and publishers to sanction official competitions and maintain the National Rankings.
          </p>
        </div>
      </div>
    </div>
  );
}
