import { Briefcase, ArrowRight } from "lucide-react";

const Projects = () => {
  return (
    <div className="wd-page">

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          My Projects
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Track your ongoing and completed projects.
        </p>
      </div>

      {/* Information Notice */}
      <div className="mb-8 flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <Briefcase size={21} />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900">
            Your Qualified Leads Get Converted into Projects
          </h3>

          <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-500">
            Once your lead gets qualified and successfully converted,
            it will appear here as a project. You can track project
            details, budget, deadlines, and progress from this section.
          </p>
        </div>
      </div>

      {/* Empty Projects State */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">

        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-500">
          <Briefcase size={28} />
        </div>

        <h3 className="mt-5 text-lg font-semibold text-gray-900">
          No Projects Yet
        </h3>

        <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
          Your qualified and converted leads will appear here as projects.
          Once a lead is successfully converted, you can track its details
          and progress from this section.
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm font-medium text-indigo-600">
          Waiting for your first project
          <ArrowRight size={16} />
        </div>

      </div>

    </div>
  );
};

export default Projects;