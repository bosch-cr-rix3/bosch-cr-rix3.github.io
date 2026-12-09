import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { createLink } from "@tanstack/react-router";
import { useState } from "react";
import technologyItems from "../technology.json";
import CategoryTags from "./CategoryTags";

const TechnologyLink = createLink(Button);

interface TechnologyProjectProps {
  filterable?: boolean;
}

function TechnologyProject({ filterable = false }: TechnologyProjectProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = [
    "All",
    ...new Set(technologyItems.flatMap((item) => item.category)),
  ];
  const visibleItems =
    activeCategory === "All"
      ? technologyItems
      : technologyItems.filter((item) => item.category.includes(activeCategory));

  return (
    <Stack spacing={3}>
      {filterable && (
        <Tabs
          aria-label="Filter technology"
        onChange={(_, category: string) => setActiveCategory(category)}
        scrollButtons="auto"
        value={activeCategory}
        variant="scrollable"
      >
          {categories.map((category) => (
            <Tab key={category} label={category} value={category} />
          ))}
        </Tabs>
      )}
      <Stack spacing={2}>
        {visibleItems.map((technology) => (
        <Card
          component="article"
          key={technology.title}
          variant="outlined"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(240px, 0.9fr) 1.1fr" },
            overflow: "hidden",
            transition: "border-color 160ms ease, box-shadow 160ms ease",
            "&:hover": {
              borderColor: "primary.light",
              boxShadow: "0 5px 16px rgba(27, 26, 24, 0.12)",
            },
          }}
        >
          <CardMedia
            component="div"
            sx={{
              minHeight: { xs: 190, md: "100%" },
              display: "grid",
              placeItems: "center",
              bgcolor: "background.default",
              color: "text.secondary",
            }}
          >
            {technology.img.endsWith(".mp4") ? (
              <video
                aria-label={`${technology.title} video`}
                autoPlay
                loop
                muted
                playsInline
                src={technology.img}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <img src={technology.img} alt={`${technology.title} image`} style={{ maxWidth: "100%", maxHeight: "100%" }} />
            )}
          </CardMedia>
          <Box sx={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
            <CardContent
              sx={{
                display: "flex",
                flex: 1,
                flexDirection: "column",
                gap: 1.5,
                p: { xs: 2.5, md: 3 },
              }}
            >
              <Typography component="h2" sx={{ fontSize: "1.5rem" }} variant="h2">
                {technology.title}
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.65 }}>
                {technology.description}
              </Typography>
              <CategoryTags categories={technology.category} />
            </CardContent>
            <CardActions sx={{ px: { xs: 2.5, md: 3 }, pb: { xs: 2.5, md: 3 } }}>
              {technology.url && (
                <Button
                  component="a"
                  href={technology.url}
                  rel="noopener noreferrer"
                  target="_blank"
                  variant="outlined"
                >
                  Home page
                </Button>
              )}
              {technology.pdf && technology.slug && (
                <TechnologyLink to="/technology/$slug" params={{ slug: technology.slug }} variant="outlined">
                  Content
                </TechnologyLink>
              )}
            </CardActions>
          </Box>
        </Card>
        ))}
      </Stack>
    </Stack>
  );
}

export default TechnologyProject;
