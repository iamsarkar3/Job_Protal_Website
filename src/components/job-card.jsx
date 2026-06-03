import { Building2, Heart, MapPinIcon, Trash2Icon } from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Link } from "react-router-dom";
import useFetch from "@/hooks/use-fetch";
import { deleteJob, saveJob } from "@/api/apiJobs";
import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { BarLoader } from "react-spinners";

const JobCard = ({
  job,
  savedInit = false,
  onJobAction = () => {},
  isMyJob = false,
}) => {
  const [saved, setSaved] = useState(savedInit);

  const { user } = useUser();

  const { loading: loadingDeleteJob, fn: fnDeleteJob } = useFetch(deleteJob, {
    job_id: job.id,
  });

  const {
    loading: loadingSavedJob,
    data: savedJob,
    fn: fnSavedJob,
  } = useFetch(saveJob);

  const handleSaveJob = async () => {
    await fnSavedJob({
      user_id: user.id,
      job_id: job.id,
    });
    onJobAction();
  };

  const handleDeleteJob = async () => {
    await fnDeleteJob();
    onJobAction();
  };

  useEffect(() => {
    if (savedJob !== undefined) setSaved(savedJob?.length > 0);
  }, [savedJob]);

  const description =
    job.description?.split(".")[0] ||
    "View the full job details to learn more about this role";

  return (
    <Card className="flex flex-col overflow-hidden border-white/10 bg-white/[0.04] shadow-xl shadow-slate-950/20 transition duration-200 hover:-translate-y-1 hover:border-teal-300/40 hover:bg-white/[0.06]">
      {loadingDeleteJob && (
        <BarLoader className="mt-4" width={"100%"} color="#36d7b7" />
      )}
      <CardHeader className="flex">
        <CardTitle className="flex items-start justify-between gap-3 text-xl font-bold leading-7">
          <span>{job.title}</span>
          {isMyJob && (
            <Trash2Icon
              size={18}
              className="mt-1 cursor-pointer text-red-300 transition hover:text-red-200"
              onClick={handleDeleteJob}
            />
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 flex-1">
        <div className="flex items-center justify-between gap-4">
          {job.company?.logo_url ? (
            <img
              src={job.company.logo_url}
              className="max-h-8 max-w-28 object-contain"
              alt={`${job.company.name} logo`}
            />
          ) : (
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Building2 size={16} />
              Company
            </div>
          )}
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <MapPinIcon size={15} /> {job.location}
          </div>
        </div>
        <hr className="border-white/10" />
        <p className="line-clamp-3 text-sm leading-6 text-slate-300">
          {description}.
        </p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Link to={`/job/${job.id}`} className="flex-1">
          <Button variant="secondary" className="w-full">
            More Details
          </Button>
        </Link>
        {!isMyJob && (
          <Button
            variant="outline"
            className="w-12"
            onClick={handleSaveJob}
            disabled={loadingSavedJob}
          >
            {saved ? (
              <Heart size={20} fill="red" stroke="red" />
            ) : (
              <Heart size={20} />
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default JobCard;
