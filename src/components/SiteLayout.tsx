import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { Link, Outlet } from "@tanstack/react-router";
import MenuIcon from "mdi-material-ui/Menu";
import { siteData } from "../data";

function SiteLayout() {
  const headerRef = useRef<HTMLElement | null>(null);
  const [isOverVideo, setIsOverVideo] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    const main = document.querySelector("main");

    if (!header || !main) {
      setIsOverVideo(false);
      return;
    }

    const updateHeaderHeight = () => {
      document.documentElement.style.setProperty(
        "--topbar-height",
        `${header.getBoundingClientRect().height}px`,
      );
    };

    let heroObserver: IntersectionObserver | undefined;
    const observeHero = () => {
      heroObserver?.disconnect();
      const hero = main.querySelector("#about");

      if (!hero) {
        setIsOverVideo(false);
        return;
      }

      heroObserver = new IntersectionObserver(
        ([entry]) => setIsOverVideo(entry.isIntersecting),
        {
          rootMargin: `-${header.getBoundingClientRect().height}px 0px 0px 0px`,
        },
      );
      heroObserver.observe(hero);
    };

    updateHeaderHeight();
    observeHero();
    const mutationObserver = new MutationObserver(observeHero);
    mutationObserver.observe(main, { childList: true, subtree: true });
    const resizeObserver = new ResizeObserver(() => {
      updateHeaderHeight();
      observeHero();
    });
    resizeObserver.observe(header);

    return () => {
      heroObserver?.disconnect();
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      document.documentElement.style.removeProperty("--topbar-height");
    };
  }, []);

  const navButtonSx = isOverVideo
    ? {
        color: "common.white",
        borderColor: "rgba(255, 255, 255, 0.65)",
        "&:hover": {
          borderColor: "common.white",
          bgcolor: "rgba(255, 255, 255, 0.12)",
        },
      }
    : {
        color: "text.primary",
        borderColor: "divider",
        "&:hover": {
          borderColor: "text.primary",
          bgcolor: "action.hover",
        },
      };

  return (
    <Container maxWidth="xl" sx={{ pb: 4 }}>
      <Stack sx={{ minHeight: "100vh" }}>
        <Box
          component="header"
          ref={headerRef}
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 1100,
            width: "100vw",
            ml: "calc(50% - 50vw)",
            borderBottom: 1,
            borderColor: isOverVideo ? "rgba(255, 255, 255, 0)" : "divider",
            bgcolor: isOverVideo
              ? "rgba(0, 0, 0, 0)"
              : "rgba(255, 255, 255, 0.5)",
            backdropFilter: isOverVideo ? "none" : "blur(12px)",
            transition: "background-color 180ms ease, border-color 180ms ease",
          }}
        >
          <Container maxWidth="xl">
            <Toolbar
              disableGutters
              sx={{
                justifyContent: "space-between",
                gap: 2,
                py: 1.5,
                flexWrap: "nowrap",
              }}
            >
              <Button
                component={Link}
                hash="about"
                sx={{
                  color: isOverVideo ? "common.white" : "text.primary",
                  fontWeight: 600,
                  px: 0,
                  transition: "color 180ms ease",
                }}
                to="/"
                variant="text"
              >
                {siteData.teamName}
              </Button>
              <Stack
                component="nav"
                direction="row"
                sx={{ display: { xs: "none", md: "flex" }, flexWrap: "wrap", gap: 1 }}
                aria-label="Primary navigation"
              >
                <Button
                  component={Link}
                  hash="publications"
                  sx={navButtonSx}
                  to="/"
                  variant="outlined"
                >
                  Publications
                </Button>
                <Button
                  component={Link}
                  hash="technology"
                  sx={navButtonSx}
                  to="/"
                  variant="outlined"
                >
                  Technology
                </Button>
                <Button
                  component={Link}
                  hash="awards"
                  sx={navButtonSx}
                  to="/"
                  variant="outlined"
                >
                  Awards
                </Button>
                <Button
                  component={Link}
                  hash="affiliations"
                  sx={navButtonSx}
                  to="/"
                  variant="outlined"
                >
                  Affiliations
                </Button>
              </Stack>
              <IconButton
                aria-label="Open navigation menu"
                aria-controls={menuAnchor ? "mobile-navigation-menu" : undefined}
                aria-expanded={menuAnchor ? "true" : undefined}
                aria-haspopup="true"
                onClick={(event) => setMenuAnchor(event.currentTarget)}
                sx={{
                  display: { xs: "inline-flex", md: "none" },
                  color: isOverVideo ? "common.white" : "text.primary",
                }}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={menuAnchor}
                id="mobile-navigation-menu"
                onClose={() => setMenuAnchor(null)}
                open={Boolean(menuAnchor)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                {[
                  ["Publications", "publications"],
                  ["Technology", "technology"],
                  ["Awards", "awards"],
                  ["Affiliations", "affiliations"],
                ].map(([label, hash]) => (
                  <MenuItem
                    component={Link}
                    hash={hash}
                    key={hash}
                    onClick={() => setMenuAnchor(null)}
                    to="/"
                  >
                    {label}
                  </MenuItem>
                ))}
              </Menu>
            </Toolbar>
          </Container>
        </Box>
        <Box component="main" sx={{ flex: 1 }}>
          <Outlet />
        </Box>
        <Box
          component="footer"
          sx={{
            mt: 10,
            pt: 3,
            borderTop: 1,
            borderColor: "divider",
            textAlign: "center",
          }}
        >
          <Typography color="text.secondary" variant="caption">
            Copyright © {new Date().getFullYear()} Bosch Research | CR/RIX3-AP.
          </Typography>
        </Box>
      </Stack>
    </Container>
  );
}

export default SiteLayout;
