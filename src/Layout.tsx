import {
  Layout as RaLayout,
  LayoutProps,
  Menu,
  MenuItemLink,
  AppBar,
  TitlePortal,
} from "react-admin";
import { Box, Typography } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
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

const CustomMenu = () => (
  <Menu>
    <Box
      sx={{
        px: 2.5,
        py: 2,
        borderBottom: "0.5px solid #1a1a1a",
        display: "flex",
        alignItems: "center",
        gap: 1.2,
      }}
    >
      <Box
        sx={{
          width: 28,
          height: 28,
          borderRadius: "6px",
          bgcolor: "#2ecc71",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BoltIcon sx={{ fontSize: 16, color: "#000" }} />
      </Box>

      <Box>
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
    </Box>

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

    <MenuItemLink to="/events" primaryText="Événements" leftIcon={<CalendarMonthIcon />} />
    <MenuItemLink to="/sessions" primaryText="Sessions" leftIcon={<AccessTimeIcon />} />
    <MenuItemLink to="/speakers" primaryText="Intervenants" leftIcon={<PeopleIcon />} />
    <MenuItemLink to="/rooms" primaryText="Salles" leftIcon={<MeetingRoomIcon />} />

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

    <MenuItemLink to="/questions" primaryText="Questions" leftIcon={<QuestionAnswerIcon />} />
  </Menu>
);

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