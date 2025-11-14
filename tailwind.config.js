module.exports = {
  theme: {
    extend: {
      keyframes: {
        move50: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(50%)" },
        },
      },
      animation: {
        move50: "move50 2s ease-in-out infinite",
      },
      container: {
        center: true,
        padding: "1rem",
        screens: {
          sm: "540px",
          md: "720px",
          lg: "960px",
          xl: "1140px",
        },
      },
      fontFamily: {
        jost: ["Jost", "sans-serif"],
        koulen: ["Koulen", "cursive"],
        lobster: ["Lobster", "cursive"],
        playwrite: ['"Playwrite IT Moderna"', "sans-serif"],
      },
    },
  },
};
