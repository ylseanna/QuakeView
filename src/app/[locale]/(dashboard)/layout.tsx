"use client";

import { Box, LinearProgress, Paper } from "@mui/material";

import { ReactNode, Suspense, useEffect, useMemo, useState } from "react";

import TitleBar from "@/components/interface/navigation/title-bar";
import NavBar from "@/components/interface/navigation/nav-bar";
import { useKeyStroke } from "@react-hooks-library/core";
import DebugWindow from "@/components/interface/debug-window";

import {
  Query,
  QueryClient,
  QueryClientProvider,
  QueryFilters,
} from "@tanstack/react-query";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import "dayjs/locale/en-gb";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { theme } from "../theme";
import BottomBar from "@/components/interface/bottom-bar/bottom-bar";
import TimelineBar from "@/components/interface/bottom-bar/timeline-bar";
import { usePathname } from "@/i18n/routing";
import Sidebars from "@/components/interface/sidebars/sidebars";
import Toolbar from "@/components/interface/toolbar";
import Legend from "@/components/map/legend/legend";
import { queryClient } from "@/providers/query-client";
import QueryMonitor from "@/components/data-sources/query-monitor";
import { useAppStateStore } from "@/providers/app-state-provider";
import { useProjectStore } from "@/providers/project-store-provider";

export default function DashboardPagesLayout(props: { children: ReactNode }) {
  const pathname = usePathname();

  const {
    queries: { queryMonitors },
    views: {
      debugVisible,
      sideBarsVisible,
      mapToolsVisible,
      bottombarVisible,
      legendVisible,
    },
  } = useAppStateStore((state) => state.appInterface);

  const { toggleDebugVisible } = useAppStateStore(
    (state) => state.appInterfaceActions.viewActions,
  );

  useKeyStroke(["F3"], () => {
    toggleDebugVisible();
  });

  const dataSourceIDs = useProjectStore((state) => state.dataSources.allIDs);

  const isLoading = useMemo(
    () =>
      queryMonitors.allKeys
        .map(
          (queryMonitorKey) =>
            queryMonitors.byKey[queryMonitorKey] &&
            Object.keys(queryMonitors.byKey[queryMonitorKey])
              .map(
                (queryKeyIndex) =>
                  queryMonitors.byKey[queryMonitorKey][queryKeyIndex]
                    .isLoading ||
                  queryMonitors.byKey[queryMonitorKey][queryKeyIndex]
                    .isFetching,
              )
              .some((el) => el),
        )
        .some((el) => el),
    [queryMonitors, dataSourceIDs],
  );

  return (
    <>
      <QueryMonitor />
      <TitleBar />
      <NavBar />
      <Box
        sx={{
          height: "calc(100vh - 32px - 64px)",
          display: "flex",
          flexDirection: "column",
          backgroundColor: theme.palette?.background?.default,
        }}
      >
        {isLoading && <LinearProgress />}
        <Suspense>
          <LocalizationProvider
            dateAdapter={AdapterDayjs}
            adapterLocale="en-gb"
          >
            <QueryClientProvider client={queryClient}>
              {debugVisible && <DebugWindow />}
              {props.children}

              {["/overview_map", "/3D_map", "/plots/stem_plot"].includes(pathname) && (
                <>
                  {bottombarVisible && <BottomBar />}
                  {pathname != "/plots/stem_plot" && <TimelineBar />}
                </>
              )}
              {[
                "/overview_map",
                "/3D_map",
                "/plots/distribution_plot",
                "/plots/GR_plot",
                "/plots/stem_plot",
              ].includes(pathname) && (
                <>
                  {legendVisible && (
                    <Legend
                      layerType={
                        pathname === "/overview_map"
                          ? "twoD"
                          : pathname === "/3D_map"
                            ? "threeD"
                            : "plot"
                      }
                    />
                  )}
                  {sideBarsVisible && <Sidebars />}
                  {mapToolsVisible && <Toolbar />}
                </>
              )}
            </QueryClientProvider>
          </LocalizationProvider>
        </Suspense>
      </Box>
    </>
  );
}
