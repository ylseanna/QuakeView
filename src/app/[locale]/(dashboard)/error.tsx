"use client"; // Error boundaries must be Client Components

import { Button, Box, Typography } from "@mui/material";
import { Alert } from "mdi-material-ui";
import { useEffect } from "react";
import { useAppStateStore } from "../../../providers/app-state-provider";
import { useProjectStore } from "../../../providers/project-store-provider";
import { Delete } from "@mui/icons-material/index";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  // reset stores
  const resetAppStore = useAppStateStore((state) => state.reset);
  const resetProjectStore = useProjectStore((state) => state.reset);

  return (
    <Box
      sx={{
        display: "flex",
        height: "calc(100vh - 80px - 32px)",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Alert sx={{ fontSize: 42, mb: 2 }} />
      <Typography variant="h4" sx={{ opacity: 0.8 }}>
        Something was a little shakey there...
      </Typography>
      {error.digest && (
        <Typography sx={{ fontFamily: "monospace" }}>{error.digest}</Typography>
      )}
      <Button
        sx={{ mt: 2 }}
        variant="outlined"
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Reset page
      </Button>
      <Button
        variant="outlined"
        color="error"
        size="small"
        onClick={() => resetAppStore()}
        startIcon={<Delete />}
        sx={{ mt: 1 }}
      >
        Clear Global App State
      </Button>
      <Button
        variant="outlined"
        color="error"
        size="small"
        onClick={() => resetProjectStore()}
        startIcon={<Delete />}
        sx={{ mt: 1 }}
      >
        Clear Project State
      </Button>
    </Box>
  );
}
