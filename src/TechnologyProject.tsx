import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { useState } from "react";
import technologyItems from "./technology.json";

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
            gridTemplateColumns: { xs: "1fr", md: "minmax(240px, 0.8fr) 1.2fr" },
            overflow: "hidden",
            transition: "border-color 160ms ease, box-shadow 160ms ease",
            "&:hover": {
              borderColor: "primary.light",
              boxShadow: "0 5px 16px rgba(27, 26, 24, 0.12)",
            },
          }}
        >
          <CardMedia
            aria-label={`${technology.title} image placeholder`}
            component="div"
            role="img"
            sx={{
              minHeight: { xs: 190, md: "100%" },
              display: "grid",
              placeItems: "center",
              bgcolor: "background.default",
              color: "text.secondary",
            }}
          >
            <img src={technology.img} alt={`${technology.title} image`} style={{ maxWidth: "100%", maxHeight: "100%" }} />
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
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {technology.category.map((category) => (
                  <Chip key={category} label={category} size="small" variant="outlined" />
                ))}
              </Box>
              <Typography component="h2" sx={{ fontSize: "1.5rem" }} variant="h2">
                {technology.title}
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.65 }}>
                {technology.description}
              </Typography>
              <Typography color="text.secondary" variant="body2">
                {technology.organization}
              </Typography>
            </CardContent>
            <CardActions sx={{ px: { xs: 2.5, md: 3 }, pb: { xs: 2.5, md: 3 } }}>
              <Button
                component="a"
                href={technology.url}
                rel="noopener noreferrer"
                target="_blank"
                variant="outlined"
              >
                Page
              </Button>
            </CardActions>
          </Box>
        </Card>
        ))}
      </Stack>
    </Stack>
  );
}

export default TechnologyProject;
