import { Boxes, BriefcaseBusiness, Download, School } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { updateApplicationStatus } from "@/api/apiApplication";
import useFetch from "@/hooks/use-fetch";
import { BarLoader } from "react-spinners";

const ApplicationCard = ({ application, isCandidate = false }) => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = application?.resume;
    link.target = "_blank";
    link.click();
  };

  const { loading: loadingHiringStatus, fn: fnHiringStatus } = useFetch(
    updateApplicationStatus,
    {
      job_id: application.job_id,
    }
  );

  const handleStatusChange = (status) => {
    fnHiringStatus(status);
  };

  return (
    <Card className="overflow-hidden border-white/10 bg-white/[0.04] shadow-xl shadow-slate-950/20">
      {loadingHiringStatus && <BarLoader width={"100%"} color="#36d7b7" />}
      <CardHeader>
        <CardTitle className="flex items-start justify-between gap-4 text-xl font-bold leading-7">
          <span>
            {isCandidate
              ? `${application?.job?.title} at ${application?.job?.company?.name}`
              : application?.name}
          </span>
          <Download
            size={18}
            className="h-8 w-8 shrink-0 cursor-pointer rounded-md bg-white p-1.5 text-black transition hover:bg-teal-100"
            onClick={handleDownload}
          />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 flex-1">
        <div className="grid gap-3 text-sm text-slate-300 md:grid-cols-3">
          <div className="flex items-center gap-2 rounded-md bg-white/[0.03] p-3">
            <BriefcaseBusiness size={15} /> {application?.experience} years of
            experience
          </div>
          <div className="flex items-center gap-2 rounded-md bg-white/[0.03] p-3">
            <School size={15} />
            {application?.education}
          </div>
          <div className="flex items-center gap-2 rounded-md bg-white/[0.03] p-3">
            <Boxes size={15} /> Skills: {application?.skills}
          </div>
        </div>
        <hr className="border-white/10" />
      </CardContent>
      <CardFooter className="flex flex-col items-start justify-between gap-3 text-sm text-slate-300 sm:flex-row sm:items-center">
        <span>{new Date(application?.created_at).toLocaleString()}</span>
        {isCandidate ? (
          <span className="rounded-md bg-teal-400/10 px-3 py-2 font-bold capitalize text-teal-200">
            Status: {application.status}
          </span>
        ) : (
          <Select
            onValueChange={handleStatusChange}
            defaultValue={application.status}
          >
            <SelectTrigger className="w-52">
              <SelectValue placeholder="Application Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="applied">Applied</SelectItem>
              <SelectItem value="interviewing">Interviewing</SelectItem>
              <SelectItem value="hired">Hired</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        )}
      </CardFooter>
    </Card>
  );
};

export default ApplicationCard;
