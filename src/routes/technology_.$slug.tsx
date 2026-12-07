import { Button, Stack, Typography } from "@mui/material";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import ArrowLeftIcon from "mdi-material-ui/ArrowLeft";
import PdfViewer from "../components/PdfViewer";
import technologyItems from "../technology.json";

export const Route = createFileRoute("/technology_/$slug")({
  loader: ({ params }) => {
    const technology = technologyItems.find(
      (item) => item.slug === params.slug && item.pdf,
    );
    if (!technology?.pdf) throw notFound();
    return { title: technology.title, pdf: technology.pdf };
  },
  component: TechnologyReportPage,
  notFoundComponent: ReportNotFound,
});

function TechnologyReportPage() {
  const { title, pdf } = Route.useLoaderData();

  return (
    <Stack component="section" spacing={3} sx={{ mt: { xs: 5, md: 8 } }}>
      <Button component={Link} to="/technology" startIcon={<ArrowLeftIcon />} sx={{ alignSelf: "flex-start" }}>
        Back to technology
      </Button>
      <Typography component="h1" variant="h2" sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}>
        {title}
      </Typography>
      <PdfViewer url={pdf} />
    </Stack>
  );
}

function ReportNotFound() {
  return (
    <Stack component="section" spacing={3} sx={{ mt: { xs: 5, md: 8 } }}>
      <Button component={Link} to="/technology" startIcon={<ArrowLeftIcon />} sx={{ alignSelf: "flex-start" }}>
        Back to technology
      </Button>
      <Typography component="h1" variant="h2">Report not found</Typography>
    </Stack>
  );
}
