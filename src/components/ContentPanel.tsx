import { Box } from "@mui/material";
import type { Topic } from "../studyData";

type ContentPanelProps = {
  activeTopicData: Topic;
};

export function ContentPanel({ activeTopicData }: ContentPanelProps) {
  const ActiveTopicPage = activeTopicData.page;

  return (
    <Box
      component="main"
      sx={{
        flex: 1,
        p: { xs: 2, md: 4 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ActiveTopicPage />
    </Box>
  );
}
