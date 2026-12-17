# Muhammad Ali, Personal DevOps Portfolio
## Project Requirements and Development Reference

**Document Type:** Functional and Technical Requirements  
**Project:** Personal Portfolio Website  
**Owner:** Muhammad Ali  
**Professional Title:** DevOps Engineer  
**Location:** Lahore, Pakistan  
**Status:** Active Development  
**Version:** 1.0

---

# 1. Project Overview

The purpose of this project is to build and maintain a professional personal portfolio website that presents Muhammad Ali's professional background, DevOps skills, technical experience, projects, certifications, and contact information.

The website must represent a professional DevOps and Infrastructure Engineer. It should demonstrate technical knowledge, practical experience, and personal projects through a modern, interactive, and visually appealing interface.

The website will be hosted using GitHub Pages.

# 2. Project Goals

The website must:

1. Establish a professional online identity.
2. Showcase DevOps and Linux Administration experience.
3. Present technical skills and tools in an organized way.
4. Highlight real world infrastructure and automation work.
5. Display personal and technical projects.
6. Provide access to certifications and CV.
7. Allow recruiters and technical professionals to contact the owner.
8. Remain responsive on desktop, tablet, and mobile.
9. Support future updates without requiring a complete redesign.
10. Maintain the existing GitHub Pages website address.

# 3. Website Design Requirements

## 3.1 Design Concept

The selected design direction is a premium dark DevOps themed portfolio with cinematic animations.

The design should combine:
- Professional dark interface.
- DevOps and infrastructure inspired visual elements.
- Smooth scrolling.
- Modern typography.
- Interactive visual effects.
- Subtle animations.
- Clean layouts.
- Consistent spacing and alignment.

## 3.2 Color Scheme

The primary design colors are:

| Element | Color |
|---|---|
| Main background | Dark navy / black |
| Secondary background | Dark blue |
| Primary accent | Electric blue |
| Main text | White |
| Secondary text | Light gray |
| Borders | Subtle dark gray |

The design should remain consistent throughout the website.

# 4. Technology Stack

The project uses the following technologies:

| Technology | Purpose |
|---|---|
| React | User interface development |
| Vite | Development server and production build |
| JavaScript | Website functionality |
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| GSAP | Advanced animations |
| GSAP ScrollTrigger | Scroll based animations |
| Lenis | Smooth scrolling |
| Git | Version control |
| GitHub | Source code repository |
| GitHub Pages | Website hosting |

Future developers should check the existing `package.json` before adding, removing, or upgrading dependencies.

# 5. Functional Requirements

## FR-01: Navigation

The website must provide clear navigation between its main sections.

Required navigation items:
- Home
- About
- Skills
- Experience
- Projects
- Certifications
- Contact

Requirements:
- Navigation links must scroll to the correct section.
- Navigation must work on desktop and mobile.
- Mobile navigation must be easy to open and close.
- Navigation must remain readable against the dark background.

## FR-02: Hero Section

The hero section is the first section visitors see.

It must contain:
- Owner's professional name.
- Professional title, DevOps Engineer.
- Short professional introduction.
- Actual profile photograph supplied by the owner.
- Call to action to view projects.
- Download CV option.
- Relevant social links.

Design requirements:
- Strong visual presentation.
- Subtle entrance animations.
- Professional typography.
- DevOps inspired background visuals.
- Clear visibility of the profile photograph.

The actual facial appearance in the supplied profile photograph must be preserved. Do not replace it with an AI generated person.

## FR-03: Animated Terminal

The hero area or another suitable section should include an animated terminal inspired by DevOps command line interfaces.

Requirements:
- Display technical commands and output.
- Use realistic Linux and DevOps examples.
- Animate text typing where appropriate.
- Keep animations smooth and lightweight.
- Do not display actual passwords, tokens, private IPs, or production credentials.

Example terminal content:

```bash
$ whoami
Muhammad Ali

$ role
DevOps Engineer

$ skills
Docker | Kubernetes | AWS | Linux

$ focus
Automation | CI/CD | Infrastructure
```

## FR-04: About Section

The About section must provide a professional introduction.

It should communicate:
- Professional background.
- DevOps and Linux Administration experience.
- Infrastructure management.
- Application and API deployment.
- MySQL administration.
- Monitoring and automation.
- Interest in cloud and DevOps technologies.

Content must be based on the actual CV and verified professional experience.

## FR-05: Skills Section

The Skills section must display technical skills in clear categories.

Required categories:

**DevOps and CI/CD**
- Jenkins
- GitHub
- GitLab
- CI/CD Pipelines

**Containers and Orchestration**
- Docker
- Docker Compose
- Kubernetes
- Helm

**Cloud and Infrastructure as Code**
- AWS
- EC2
- S3
- RDS
- Lambda
- CloudFormation
- Terraform

**Configuration Management**
- Ansible

**Web Servers and Load Balancing**
- NGINX
- Apache HTTP Server
- HAProxy

**Monitoring**
- Prometheus
- Grafana
- Grafana Alerting
- Discord Webhooks

**Database Administration**
- MySQL
- MariaDB

**Operating Systems and Scripting**
- Ubuntu
- Linux
- RHEL
- CentOS
- Windows Server
- Bash
- PowerShell

Requirements:
- Skills must be grouped logically.
- Use relevant icons where appropriate.
- Do not show misleading proficiency percentages.
- Keep the layout easy to update.

## FR-06: Professional Experience

The website must show professional experience in chronological order.

### MicroTech

**Position:** DevOps Engineer  
**Duration:** 2025 to Present  
**Location:** Lahore, Pakistan

Responsibilities:
- Manage Linux and Windows Server environments.
- Configure HAProxy and NGINX load balancing.
- Deploy and maintain web applications and APIs.
- Perform MySQL administration and troubleshooting.
- Manage database backups, restores, archives, and data purging.
- Configure Prometheus and Grafana monitoring.
- Develop dashboards and CPU and RAM alerts with Discord notifications.
- Automate routine operational tasks using Bash and PowerShell.
- Troubleshoot production infrastructure and application issues.

### Cyberwing.pk

**Position:** DevOps Engineer and Linux Administration Support  
**Duration:** April 2024 to July 2025  
**Location:** Lahore, Pakistan

Responsibilities:
- Set up and maintain Linux server environments.
- Configure and troubleshoot Linux services.
- Work with containerized applications.
- Practice CI/CD workflows.
- Perform infrastructure maintenance and monitoring.
- Support automation and troubleshooting activities.

Requirements:
- Display company, position, dates, and responsibilities.
- Use a professional timeline or card layout.
- Keep experience descriptions concise.
- Do not add unsupported achievements or performance metrics.

## FR-07: Projects Section

The website must display technical projects with descriptions and relevant technologies.

Initial project list:

1. Grafana Monitoring and Discord Alerting
2. Multi Container Application Using Docker Compose
3. Kubernetes Application Deployment with Helm
4. AWS Infrastructure Using CloudFormation
5. Linux Monitoring and Automation
6. Python Backup Automation to AWS S3
7. LAMP Stack Deployment

Each project should support:
- Project title.
- Short description.
- Technologies used.
- Relevant image or visual.
- GitHub repository link when available.
- Live demo link when available.

Do not create fake repository links or claim that a project is publicly available when it is not.

The projects section must be easy to expand.

## FR-08: Certifications Section

Display the certifications listed in the CV:

- Red Hat Certified System Administrator (RHCSA).
- Cisco Cybersecurity Essentials.
- Certified Ethical Hacker (CEH), EC Council.
- DevOps Certification, Cyberwing.pk.

Requirements:
- Display certification name.
- Display issuing organization.
- Include certificate image or verification link when available.
- Do not invent certification IDs or verification URLs.

## FR-09: Contact Section

The contact section must provide ways to connect professionally.

Required links:
- LinkedIn
- GitHub
- Email

Requirements:
- Links must work correctly.
- Email should open the visitor's email application.
- Social links should open the correct profiles.
- Do not expose private or confidential information.

## FR-10: CV Download

The website must provide an option to download the latest approved CV in PDF format.

Requirements:
- CV should be stored in the appropriate public assets directory.
- Download link must work.
- The file should have a professional filename.
- Updating the CV must not require changing unrelated website components.

## FR-11: Animations and Scrolling

Use GSAP, ScrollTrigger, and Lenis for the intended visual experience.

Requirements:
- Smooth scrolling.
- Hero entrance animations.
- Section reveal animations.
- Text and terminal animations.
- Project card animations.
- Navigation transitions where appropriate.

Performance requirements:
- Avoid unnecessary animations.
- Avoid animation that blocks user interaction.
- Respect reduced motion preferences.
- Ensure animations work on mobile devices.
- Prevent layout shifts and excessive loading delays.

## FR-12: Responsive Design

The website must support:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile phones.

Requirements:
- No horizontal overflow.
- Readable typography.
- Correct image scaling.
- Functional mobile navigation.
- Proper spacing at all screen sizes.
- Buttons and links must be easy to use on touch screens.

# 6. Non Functional Requirements

## NFR-01: Performance

- Optimize images.
- Avoid unnecessary JavaScript dependencies.
- Minimize large assets.
- Use production builds.
- Keep page loading time reasonable.

## NFR-02: Security

- Never store passwords, API keys, tokens, or credentials in source code.
- Never publish production server details.
- Never expose private infrastructure information.
- Do not commit `.env` files containing secrets.
- Keep dependencies updated when needed.

## NFR-03: Maintainability

- Keep React components organized.
- Use reusable components.
- Separate styling from application logic where practical.
- Keep project content easy to update.
- Avoid unnecessary duplicate code.
- Preserve existing functionality during updates.

## NFR-04: Accessibility

- Use semantic HTML.
- Provide alternative text for meaningful images.
- Maintain sufficient color contrast.
- Ensure keyboard navigation works.
- Use readable text sizes.
- Provide clear focus indicators.

# 7. GitHub Repository and Deployment

**Repository:**

https://github.com/EngineerMuhammadAli977/EngineerMuhammadAli977.github.io

**Live Website:**

https://engineermuhammadali977.github.io/

**Hosting:** GitHub Pages

## Deployment Requirements

1. Develop and test changes locally.
2. Install dependencies when required.
3. Run the production build.
4. Confirm the build succeeds.
5. Review Git changes.
6. Commit approved changes.
7. Push to the existing GitHub repository.
8. Verify GitHub Actions deployment.
9. Verify the live website.

## Local Development Commands

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Git Commands

```bash
git status
git add .
git commit -m "Update portfolio website"
git push origin main
```

Important:
- Continue using the existing repository.
- Do not delete the `.git` directory.
- Do not create a new repository for normal updates.
- Do not force push.
- Keep GitHub Pages deployment configuration working.
- Verify the actual branch before pushing.

# 8. Future Update Requirements

Future development must follow these rules:

1. Preserve the existing dark DevOps visual theme.
2. Maintain the current professional identity.
3. Keep the website responsive.
4. Preserve existing working sections unless an approved change requires otherwise.
5. Do not remove existing features without checking their purpose.
6. Do not introduce fake professional experience.
7. Do not add invented project metrics or achievements.
8. Keep all links and downloads functional.
9. Maintain smooth scrolling and animations.
10. Test the production build before deployment.
11. Check GitHub Actions after every deployment.
12. Update this requirements document when major features or technologies change.

# 9. Future Enhancement Ideas

These are optional improvements, not mandatory features:

- Dedicated project detail pages.
- Live GitHub project integration.
- GitHub contribution activity.
- More detailed technical case studies.
- Additional cloud and Kubernetes projects.
- Improved SEO and social sharing metadata.
- Website visitor analytics with privacy considerations.
- A downloadable technical project summary.
- Dark and light theme selection.
- Contact form with a secure backend or trusted form service.

# 10. Acceptance Criteria

The project will be considered successful when:

- The website opens using the existing GitHub Pages URL.
- All required sections are visible and functional.
- The correct profile photograph is displayed.
- The CV downloads successfully.
- Social and contact links work.
- Animations run without breaking the layout.
- Desktop and mobile layouts work correctly.
- The production build completes successfully.
- GitHub Pages deployment completes successfully.
- No confidential information is exposed.
- The website accurately represents the owner's professional background.

---

# 11. Instructions for Future AI Development

Whenever this project is updated by an AI assistant or developer, follow these instructions:

**Role:** Act as a senior frontend developer and UI/UX designer with experience in React, Vite, GSAP, modern CSS, and GitHub Pages deployment.

Before making changes:

1. Understand the existing project structure.
2. Review the current source code.
3. Read this requirements document.
4. Identify the components affected by the requested update.
5. Preserve all unrelated working functionality.

During development:

1. Use the existing React and Vite architecture.
2. Maintain the premium dark DevOps design.
3. Keep code readable and reusable.
4. Use GSAP and ScrollTrigger where suitable.
5. Ensure responsive behavior.
6. Avoid unnecessary dependencies.
7. Do not invent professional details.
8. Do not expose confidential information.

After development:

1. Explain which files were changed.
2. Explain what was added or modified.
3. Provide exact commands to test the changes.
4. Run or guide the user through `npm run build`.
5. Provide Git commands for deployment.
6. Explain how to verify the live website.

**Most important rule:** Every future update must improve the existing portfolio without unnecessarily rebuilding the entire project or breaking its current design, functionality, and GitHub Pages deployment.
