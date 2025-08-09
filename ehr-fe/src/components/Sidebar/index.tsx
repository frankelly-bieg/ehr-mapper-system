import { Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

interface SidebarProps {
  items: { label: string; path: string }[];
}

export default function Sidebar({ items }: SidebarProps) {
  return (
    <Drawer variant="permanent" sx={{ width: 150, flexShrink: 0 }}>
      <List>
        {items.map((item) => (
          <ListItemButton key={item.path} component={Link} to={item.path}>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
