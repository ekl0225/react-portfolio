import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./BurgerMenu.module.css";

function BurgerMenu() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return <></>;
}

export default BurgerMenu;
