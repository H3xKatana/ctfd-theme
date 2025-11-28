# Fennec CTF Theme - Comprehensive Project Overview

## Project Description
Fennec CTF Theme is a custom dark theme for CTFd (Capture The Flag data), based on the Odin Theme. It's a complete re-skin of the CTFd platform with dark mode aesthetics and modern UI elements. The theme appears to be a customized version of the Odin theme, potentially for a specific CTF (Capture The Flag) competition or organization.

## Architecture & Technologies
- **Platform**: CTFd (CTF platform framework)
- **Template Engine**: Jinja2 (based on the .html templates with Jinja2 syntax)
- **Frontend**: HTML, CSS, JavaScript
- **Framework**: Bootstrap 4.3.1 (evident from CSS files)
- **Structure**: 
  - `templates/` - Jinja2 template files for all CTFd pages
  - `static/` - Static assets (CSS, JS, images, fonts)
  - `assets/` - Additional asset files

## Key Features
- Complete dark theme implementation
- Responsive design using Bootstrap 4
- Custom styling for all CTFd pages (login, register, challenges, scoreboard, etc.)
- Modern UI with dark aesthetics
- Includes components, macros, and page-specific templates

## Directory Structure
```
fennec-theme/
├── assets/           # Additional assets
├── static/           # Static files (CSS, JS, images, fonts)
│   ├── css/          # Stylesheet files (development and minified versions)
│   ├── fonts/        # Font files
│   ├── img/          # Image assets and screenshots
│   ├── js/           # JavaScript files (development and minified versions)
│   └── sounds/       # Sound assets
└── templates/        # Jinja2 template files
    ├── components/   # Reusable UI components
    ├── errors/       # Error page templates
    ├── macros/       # Template macros
    ├── teams/        # Team-related templates
    ├── users/        # User-related templates
    └── *.html        # Main page templates
```

## Template Files
The theme includes templates for:
- `base.html` - Main layout template
- User pages (login, register, settings, etc.)
- Challenge pages (challenge listing, individual challenges)
- Admin pages (config, setup)
- Scoreboard
- Notifications
- Error pages

## Frontend Assets
- CSS files are provided in both development (.dev.css) and minified (.min.css) formats
- JavaScript files include core functionality, helpers, and vendor bundles
- All assets follow a development/production pattern with both .dev and .min versions

## Installation & Usage
Based on the original Odin theme documentation (since this appears to be a fork), the theme can be installed by:
1. Cloning to the CTFd themes directory
2. Selecting the theme in the CTFd admin panel under Config > Themes

## Development Conventions
- Uses Bootstrap 4 for responsive grid and components
- Follows CTFd theme development standards
- Template inheritance through base.html
- Includes proper favicon and meta tags
- JavaScript and CSS are properly deferred for performance

## Customization Points
- Theme settings can be managed through CTFd admin panel
- CSS variables from Bootstrap for easy customization
- Template blocks allow for easy extension
- JavaScript initialization object for client-side configuration

## Notable Implementation Details
- The theme uses a combination of custom CSS and Bootstrap 4
- Templates follow CTFd's extension points for plugins
- Proper CSRF handling through Jinja2 templating
- Client-side configuration via JavaScript init object
- Responsive design for mobile and desktop compatibility

## Maintenance & Updates
- All CSS and JS files are provided in both development and minified versions
- Clear separation between theme-specific styles and framework styles
- Template structure allows for easy updates while maintaining customizations