"use client";

import { Box, Container, useTheme } from "@mui/material";
import { ScrollBarStyling } from "@/components/custom/scrollbar-styling";
import DataSelector from "@/components/interface/source_selection/datasource-selector";
import DataSourceBrowser from "@/components/interface/source_selection/datasource-browser";

export default function Page() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        minHeight: "100%",
        w: "100%",
        pb: 2,
        ...ScrollBarStyling,
        backgroundColor: theme.palette.background.default,
      }}
    >
      <Container sx={{ pt: 2, pb: 4 }}>
        <DataSelector />
        <DataSourceBrowser />
      </Container>
    </Box>
  );
}
