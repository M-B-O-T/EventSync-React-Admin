import {
  Layout as RaLayout,
  LayoutProps,
  Menu,
  MenuItemLink,
  AppBar,
  TitlePortal,
  useSidebarState,
} from "react-admin";
import { Box, Typography } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PeopleIcon from "@mui/icons-material/People";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";

const CustomAppBar = () => (
  <AppBar
    sx={{
      backgroundColor: "#111",
      borderBottom: "0.5px solid #1a1a1a",
      boxShadow: "none",
      "& .RaAppBar-title": { display: "none" },
    }}
  >
    <TitlePortal />
  </AppBar>
);

const CustomMenu = () => {
  const [sidebarOpen] = useSidebarState();

  return (
    <Menu>
      <Box
        sx={{
          px: sidebarOpen ? 2.5 : 1,
          py: 2,
          borderBottom: "0.5px solid #1a1a1a",
          display: "flex",
          alignItems: "center",
          gap: 1.2,
          overflow: "hidden",
          justifyContent: sidebarOpen ? "flex-start" : "center",
        }}
      >
        <Box
          sx={{
            width: 28,
            height: 28,
            minWidth: 28,
            borderRadius: "6px",
            bgcolor: "#2ecc71",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <BoltIcon sx={{ fontSize: 16, color: "#000" }} />
        </Box>

        {sidebarOpen && (
          <Box sx={{ overflow: "hidden", whiteSpace: "nowrap" }}>
            <Typography sx={{ fontSize: 13, fontWeight: 500, color: "#fff", lineHeight: 1 }}>
              EventSync
            </Typography>
            <Typography
              sx={{
                fontSize: 9,
                color: "#555",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Admin
            </Typography>
          </Box>
        )}
      </Box>

      <MenuItemLink to="/" primaryText="Dashboard" leftIcon={<DashboardIcon />} />

      {sidebarOpen && (
        <Typography
          sx={{
            fontSize: 9,
            color: "#444",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            px: 2.5,
            pt: 2,
            pb: 0.5,
          }}
        >
          Contenu
        </Typography>
      )}

      <MenuItemLink to="/events" primaryText="Événements" leftIcon={<CalendarMonthIcon />} />
      <MenuItemLink to="/sessions" primaryText="Sessions" leftIcon={<AccessTimeIcon />} />
      <MenuItemLink to="/speakers" primaryText="Intervenants" leftIcon={<PeopleIcon />} />
      <MenuItemLink to="/rooms" primaryText="Salles" leftIcon={<MeetingRoomIcon />} />

      {sidebarOpen && (
        <Typography
          sx={{
            fontSize: 9,
            color: "#444",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            px: 2.5,
            pt: 2,
            pb: 0.5,
          }}
        >
          Interactions
        </Typography>
      )}

      <MenuItemLink to="/questions" primaryText="Questions" leftIcon={<QuestionAnswerIcon />} />
    </Menu>
  );
};

export const Layout = (props: LayoutProps) => (
  <RaLayout
    {...props}
    menu={CustomMenu}
    appBar={CustomAppBar}
    sx={{
      "& .RaSidebar-fixed": {
        backgroundColor: "#0a0a0a",
        borderRight: "0.5px solid #1a1a1a",
        paddingTop: "0 !important",
      },

      "& .RaEdit-main, & .RaCreate-main": {
        display: "flex",
        justifyContent: "center",
      },

      "& .RaEdit-card, & .RaCreate-card": {
        width: "100%",
        maxWidth: 700,
        marginTop: 0,
        borderRadius: 2,
      },
    }}
  />
);