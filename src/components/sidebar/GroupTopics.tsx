import { ChevronRight } from "@mui/icons-material";
import { Box, ListItemButton, Typography } from "@mui/material";
import type { Group } from "../../studyData";

type GroupTopicsProps = {
  group: Group;
  activeTopic: string;
  onSelectTopic: (groupKey: string, topicTitle: string) => void;
};

export function GroupTopics({
  group,
  activeTopic,
  onSelectTopic,
}: GroupTopicsProps) {
  return (
    <Box
      sx={{
        ml: 3,
        pl: 2,
        borderLeft: "1px solid rgba(148, 163, 184, 0.28)",
        display: "grid",
        gap: 0.5,
      }}
    >
      {group.topics.map((topic) => {
        const isActive = activeTopic === topic.title;

        return (
          <ListItemButton
            key={topic.title}
            selected={isActive}
            onClick={() => onSelectTopic(group.key, topic.title)}
            sx={{
              minHeight: 42,
              px: 1.5,
              py: 0.9,
              borderRadius: 2,
              position: "relative",
              bgcolor: "transparent",
              border: "transparent",
            }}
          >
            <Typography
              sx={{
                fontWeight: isActive ? 700 : 500,
                color: "text.secondary",
                fontSize: 14,
              }}
            >
              {topic.title}
            </Typography>
            <ChevronRight
              fontSize="small"
              sx={{ ml: "auto", color: "text.disabled" }}
            />
          </ListItemButton>
        );
      })}
    </Box>
  );
}
