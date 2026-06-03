import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import companies from "../data/companies.json";
import faqs from "../data/faq.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Building2, Search, Users } from "lucide-react";

const LandingPage = () => {
  return (
    <main className="flex flex-col gap-12 py-8 sm:gap-16 sm:py-14">
      <section className="grid items-center gap-8 py-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-teal-400/20 bg-teal-400/10 px-3 py-2 text-sm font-medium text-teal-200">
            <BadgeCheck size={16} />
            Trusted hiring workspace
          </div>
          <h1 className="gradient-title font-extrabold text-5xl leading-tight sm:text-6xl lg:text-7xl">
            Find Your Dream Job Faster with JobSathi
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-xl lg:mx-0">
            Explore quality roles, save the best matches, and manage every
            application from one clean dashboard.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link to={"/jobs"}>
              <Button variant="blue" size="xl" className="w-full sm:w-auto">
                <Search size={20} className="mr-2" />
                Find Jobs
              </Button>
            </Link>
            <Link to={"/post-job"}>
              <Button
                variant="secondary"
                size="xl"
                className="w-full border border-white/10 bg-white/10 text-white hover:bg-white/15 sm:w-auto"
              >
                Post a Job
                <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="page-glow overflow-hidden rounded-lg border border-white/10 bg-slate-900/70">
          <img
            src="/banner.jpeg"
            className="aspect-[4/3] w-full object-cover opacity-90"
            alt="Professionals collaborating"
          />
        </div>
      </section>
      <Carousel
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
        className="w-full rounded-lg border border-white/10 bg-white/[0.03] py-7"
      >
        <CarouselContent className="flex items-center gap-5 sm:gap-20">
          {companies.map(({ name, id, path }) => (
            <CarouselItem key={id} className="basis-1/3 lg:basis-1/6">
              <img
                src={path}
                alt={name}
                className="h-9 object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-14"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="border-white/10 bg-white/[0.04] shadow-xl shadow-slate-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-bold">
              <Users className="text-teal-300" />
              For Job Seekers
            </CardTitle>
          </CardHeader>
          <CardContent className="leading-7 text-slate-300">
            Search and apply for jobs, track applications, and more.
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-white/[0.04] shadow-xl shadow-slate-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-bold">
              <Building2 className="text-blue-300" />
              For Employers
            </CardTitle>
          </CardHeader>
          <CardContent className="leading-7 text-slate-300">
            Post jobs, manage applications, and find the best candidates.
          </CardContent>
        </Card>
      </section>

      <Accordion type="multiple" className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index + 1}`}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </main>
  );
};

export default LandingPage;
