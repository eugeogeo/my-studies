import { useMemo, useState } from "react";
import { Box } from "@mui/material";
import { ContentPanel } from "./components/ContentPanel";
import { topicGroups } from "./studyData";
import { Sidebar } from "./components/Sidebar";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeGroup, setActiveGroup] = useState(topicGroups[0].key);
  const [activeTopic, setActiveTopic] = useState(
    topicGroups[0].topics[0].title,
  );

  const activeGroupData = useMemo(
    () =>
      topicGroups.find((group) => group.key === activeGroup) ?? topicGroups[0],
    [activeGroup],
  );

  const activeTopicData =
    activeGroupData.topics.find((topic) => topic.title === activeTopic) ??
    activeGroupData.topics[0];

  return (
    <Box
      sx={{
        minHeight: "100svh",
        display: "flex",
        background:
          "radial-gradient(circle at top left, rgba(59, 130, 246, 0.14), transparent 28%), linear-gradient(135deg, #eef2f7 0%, #f7f8fb 48%, #eef2f7 100%)",
      }}
    >
      <Sidebar
        collapsed={collapsed}
        activeGroup={activeGroup}
        activeTopic={activeTopic}
        onToggleCollapsed={() => setCollapsed((value) => !value)}
        onSelectGroup={(groupKey) => {
          const nextGroup = topicGroups.find((group) => group.key === groupKey);

          if (nextGroup) {
            setActiveGroup(groupKey);
            setActiveTopic(nextGroup.topics[0].title);
          }
        }}
        onSelectTopic={(groupKey, topicTitle) => {
          setActiveGroup(groupKey);
          setActiveTopic(topicTitle);
        }}
      />

      <ContentPanel activeTopicData={activeTopicData} />
    </Box>
  );
}

export default App;
