// Page settings for the Tailwind build. Each page keeps its own colours and corner sizes.
export default {
  "home": {
    "page": "index.html",
    "config": {
      "darkMode": "class",
      "theme": {
        "extend": {
          "colors": {
            "primary": "#f33fab",
            "accent-lime": "#bef264",
            "accent-blue": "#38bdf8",
            "accent-coral": "#fb7185",
            "background-light": "#f8f5f7",
            "background-dark": "#22101b",
            "card-dark": "#2d1624"
          },
          "fontFamily": {
            "display": [
              "Plus Jakarta Sans",
              "PJF",
              "sans-serif"
            ]
          },
          "borderRadius": {
            "DEFAULT": "0px",
            "lg": "0px",
            "xl": "0px",
            "full": "9999px"
          }
        }
      }
    }
  }
};
