import { ChevronRight } from "@mui/icons-material";
import {
  Box,
  Collapse,
  List,
  ListItemButton,
  Tooltip,
  Typography,
} from "@mui/material";
import type { Group } from "../../studyData";
import { GroupTopics } from "./GroupTopics";

type SidebarTopicsProps = {
  collapsed: boolean;
  groups: Group[];
  activeGroup: string;
  activeTopic: string;
  onSelectGroup: (groupKey: string) => void;
  onSelectTopic: (groupKey: string, topicTitle: string) => void;
};

type GroupItemProps = {
  collapsed: boolean;
  group: Group;
  isOpen: boolean;
  activeTopic: string;
  onSelectGroup: (groupKey: string) => void;
  onSelectTopic: (groupKey: string, topicTitle: string) => void;
};

function GroupItem({
  collapsed,
  group,
  isOpen,
  activeTopic,
  onSelectGroup,
  onSelectTopic,
}: GroupItemProps) {
  return (
    <Box sx={{ display: "grid", gap: 0.5 }}>
      <Tooltip title={collapsed ? group.title : ""} placement="right">
        <ListItemButton
          onClick={() => onSelectGroup(group.key)}
          sx={{
            minHeight: 52,
            px: collapsed ? 1.25 : 1.5,
            py: 1.25,
            borderRadius: 2,
            justifyContent: collapsed ? "center" : "space-between",
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}
          >
            {!collapsed ? (
              <Typography sx={{ fontWeight: 700, fontSize: 14 }} noWrap>
                {group.title}
              </Typography>
            ) : null}
          </Box>

          {!collapsed ? (
            <ChevronRight
              fontSize="small"
              sx={{
                transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                transition: "transform 180ms ease",
                color: "text.secondary",
              }}
            />
          ) : null}
        </ListItemButton>
      </Tooltip>

      {!collapsed ? (
        <Collapse in={isOpen} timeout="auto" unmountOnExit>
          <GroupTopics
            group={group}
            activeTopic={activeTopic}
            onSelectTopic={onSelectTopic}
          />
        </Collapse>
      ) : null}
    </Box>
  );
}

export function SidebarTopics({
  collapsed,
  groups,
  activeGroup,
  activeTopic,
  onSelectGroup,
  onSelectTopic,
}: SidebarTopicsProps) {
  return (
    <List disablePadding sx={{ display: "grid", gap: 0.75 }}>
      {groups.map((group) => (
        <GroupItem
          key={group.key}
          collapsed={collapsed}
          group={group}
          isOpen={activeGroup === group.key}
          activeTopic={activeTopic}
          onSelectGroup={onSelectGroup}
          onSelectTopic={onSelectTopic}
        />
      ))}
    </List>
  );
}
