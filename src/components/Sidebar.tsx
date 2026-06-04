import { Box, Divider, Drawer } from "@mui/material";
import { topicGroups } from "../studyData";
import { SidebarHeader } from "./sidebar/SidebarHeader";
import { SidebarTopics } from "./sidebar/SidebarTopics";

type SidebarProps = {
  collapsed: boolean;
  activeGroup: string;
  activeTopic: string;
  onToggleCollapsed: () => void;
  onSelectGroup: (groupKey: string) => void;
  onSelectTopic: (groupKey: string, topicTitle: string) => void;
};

export function Sidebar({
  collapsed,
  activeGroup,
  activeTopic,
  onToggleCollapsed,
  onSelectGroup,
  onSelectTopic,
}: SidebarProps) {
  const sidebarWidth = collapsed ? 96 : 332;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: sidebarWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: sidebarWidth,
          boxSizing: "border-box",
          overflowX: "hidden",
          borderRight: "1px solid rgba(15, 23, 42, 0.08)",
          backgroundColor: "rgba(255, 255, 255, 0.82)",
          backdropFilter: "blur(18px)",
          transition: "width 220ms ease",
        },
      }}
    >
      <Box
        sx={{
          p: 2.5,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <SidebarHeader
          collapsed={collapsed}
          onToggleCollapsed={onToggleCollapsed}
        />

        <Box
          sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1.5 }}
        >
          <SidebarTopics
            collapsed={collapsed}
            groups={topicGroups}
            activeGroup={activeGroup}
            activeTopic={activeTopic}
            onSelectGroup={onSelectGroup}
            onSelectTopic={onSelectTopic}
          />
        </Box>

        <Divider />
      </Box>
    </Drawer>
  );
}
