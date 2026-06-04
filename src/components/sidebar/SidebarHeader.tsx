import { Avatar, Box, IconButton, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

type SidebarHeaderProps = {
  collapsed: boolean;
  onToggleCollapsed: () => void;
};

export function SidebarHeader({
  collapsed,
  onToggleCollapsed,
}: SidebarHeaderProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: collapsed ? "center" : "space-between",
      }}
    >
      {!collapsed ? (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Box>
            <Typography
              sx={{ fontWeight: 900, lineHeight: 1, color: "text.primary" }}
            >
              my-studies
            </Typography>
            <Typography variant="caption" color="text.secondary">
              base de topicos de computacao
            </Typography>
          </Box>
        </Box>
      ) : (
        <Avatar
          sx={{ width: 40, height: 40, bgcolor: "#111827", fontWeight: 800 }}
        >
          ms
        </Avatar>
      )}

      <IconButton
        size="small"
        onClick={onToggleCollapsed}
        sx={{
          ml: collapsed ? 0 : 1,
          border: "1px solid rgba(148, 163, 184, 0.28)",
          bgcolor: "background.paper",
          boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
        }}
      >
        {collapsed ? (
          <ChevronRight fontSize="small" />
        ) : (
          <ChevronLeft fontSize="small" />
        )}
      </IconButton>
    </Box>
  );
}
