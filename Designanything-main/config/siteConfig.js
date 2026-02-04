// Site Configuration
// This file contains all the configuration settings for the website

export const siteConfig = {
  theme: {
    // Single theme: palette #1B1B1B, #555151, #9F9689, #623F2B, #B76E2D, #FFF1E2
    default: {
      backgroundColor: "#FFF1E2",  // Cream
      fontColor: "#1B1B1B",        // Dark grey
      cardBackground: "#FFF1E2",    // Cream
      headingColor: "#623F2B",     // Dark brown
      accentColor: "#B76E2D",      // Rust
      mutedColor: "#9F9689"        // Taupe
    }
  },
  layout: {
    downloadsSection: {
      visible: false
    },
    homePage: {
      heroVideo: {
        increaseSize: true,
        responsive: true,
        aspectRatio: "maintain"
      }
    },
    aboutPage: {
      readyToWorkTogetherSection: {
        visible: true
      }
    },
    teamPage: {
      individualProfiles: {
        enabled: true
      },
      teamOverview: {
        enabled: true
      }
    }
  },
  typography: {
    headingFontFamily: "inherit",
    bodyFontFamily: "inherit",
    headingWeight: 700,
    bodyWeight: 400,
    headingSize: "2rem",
    bodySize: "1rem"
  },
  sections: {
    missionAndVision: {
      background: "transparent",
      alignment: "side_by_side",
      spacing: "regular"
    },
    values: {
      alignment: "center",
      icons: "enabled",
      background: "card"
    }
  }
}

// Helper functions to get configuration values
export const getThemeConfig = () => {
  return siteConfig.theme.default
}

export const getLayoutConfig = (section) => {
  return siteConfig.layout[section] || {}
}

export const getTypographyConfig = () => {
  return siteConfig.typography
}

export const getSectionConfig = (section) => {
  return siteConfig.sections[section] || {}
}

// CSS Custom Properties generator (single theme)
export const generateCSSVariables = () => {
  const theme = getThemeConfig()
  return {
    '--bg-color': theme.backgroundColor,
    '--font-color': theme.fontColor,
    '--card-bg': theme.cardBackground,
    '--heading-color': theme.headingColor,
    '--heading-size': siteConfig.typography.headingSize,
    '--body-size': siteConfig.typography.bodySize,
    '--heading-weight': siteConfig.typography.headingWeight,
    '--body-weight': siteConfig.typography.bodyWeight,
  }
}
