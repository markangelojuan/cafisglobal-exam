import { AppBar, Toolbar, Typography } from "@mui/material";
import { FaGlobeAmericas } from "react-icons/fa";

const NavBar = () => {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar>
        <FaGlobeAmericas className="text-3xl mr-3" />
        <Typography
          variant="h5"
          component="div"
          sx={{ flexGrow: 1, fontWeight: 600 }}
        >
          World Data
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
