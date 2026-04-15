import React from "react";

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h3 className="text-xs uppercase tracking-[0.24em] text-gray-500">
        {title}
      </h3>
      {children}
    </section>
  );
}

export default function ResumePreview({ resume, complete }) {
  const hasContent =
    resume.name ||
    resume.headline ||
    resume.summary ||
    resume.skills?.length ||
    resume.education?.length ||
    resume.experience?.length ||
    resume.projects?.length;

  return (
    <div className="bg-[#161616] rounded-xl border border-[#2a2a2a] p-4 shadow-inner sm:p-5 h-[62vh] sm:h-[70vh] lg:h-[80vh] overflow-y-auto">
      {!hasContent ? (
        <div className="text-center text-gray-500 mt-16 text-sm leading-relaxed sm:mt-20">
          Your resume will appear here as you build it.
        </div>
      ) : (
        <div className="space-y-5 text-sm sm:space-y-6">
          <div className="space-y-2 border-b border-[#2a2a2a] pb-4">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              {resume.name || "Your Name"}
            </h2>
            {resume.headline ? (
              <p className="text-gray-300">{resume.headline}</p>
            ) : null}
            <div className="flex flex-wrap gap-2 text-xs text-gray-400 sm:gap-3">
              {resume.email ? <span>{resume.email}</span> : null}
              {resume.phone ? <span>{resume.phone}</span> : null}
              {resume.location ? <span>{resume.location}</span> : null}
            </div>
          </div>

          {resume.summary ? (
            <Section title="Summary">
              <p className="text-gray-300 leading-relaxed">{resume.summary}</p>
            </Section>
          ) : null}

          {resume.skills?.length ? (
            <Section title="Skills">
              <div className="flex flex-wrap gap-2">
                {resume.skills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-full border border-[#343434] bg-[#1b1b1b] px-3 py-1 text-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Section>
          ) : null}

          {resume.education?.length ? (
            <Section title="Education">
              <div className="space-y-3">
                {resume.education.map((item, index) => (
                  <div key={`${item.school}-${index}`} className="space-y-1">
                    <div className="font-medium text-gray-100">{item.school}</div>
                    <div className="text-gray-400">
                      {[item.degree, item.year].filter(Boolean).join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          ) : null}

          {resume.experience?.length ? (
            <Section title="Experience">
              <div className="space-y-4">
                {resume.experience.map((item, index) => (
                  <div key={`${item.company}-${index}`} className="space-y-1">
                    <div className="font-medium text-gray-100">
                      {item.role || "Role"} {item.company ? `@ ${item.company}` : ""}
                    </div>
                    <div className="text-xs uppercase tracking-wide text-gray-500">
                      {item.dates}
                    </div>
                    {item.highlights?.length ? (
                      <ul className="list-disc space-y-1 pl-5 text-gray-300">
                        {item.highlights.map((highlight, highlightIndex) => (
                          <li key={`${highlightIndex}-${highlight}`}>{highlight}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </Section>
          ) : null}

          {resume.projects?.length ? (
            <Section title="Projects">
              <div className="space-y-3">
                {resume.projects.map((item, index) => (
                  <div key={`${item.name}-${index}`}>
                    <div className="font-medium text-gray-100">{item.name}</div>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </Section>
          ) : null}

          {complete ? (
            <div className="rounded-lg border border-emerald-700/50 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              Resume draft complete. You can keep refining details or export the final version next.
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}