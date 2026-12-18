<div align="center">

# Ritushree Dutta

### Freelance Web Developer &amp; AWS Cloud Engineer

Fast, secure websites and web apps, hosted on AWS for almost nothing a month.

[![Live site](https://img.shields.io/badge/live-rits1309.github.io-0f766e?style=for-the-badge)](https://rits1309.github.io)
[![Deploy](https://img.shields.io/github/actions/workflow/status/rits1309/rits1309.github.io/deploy.yml?branch=main&style=for-the-badge&label=deploy)](https://github.com/rits1309/rits1309.github.io/actions)
[![Hosted on GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-1c1917?style=for-the-badge&logo=github)](https://pages.github.com)

<br />

<a href="https://rits1309.github.io">
  <img src="assets/preview.png" alt="Preview of the portfolio home page" width="880" />
</a>

</div>

---

## What this site is

My freelance portfolio. It explains what I build, shows real work, and gives clients an easy way to start a project.

| Section | What it covers |
|---|---|
| **Services** | Business websites, catalogues with WhatsApp ordering, web apps on AWS, hosting, security checks, cost review |
| **Selected work** | AABHA candle studio website, The Mind Commons client website, CloudOps AI Assistant, and this site |
| **Background** | Cloud engineering experience and certifications that back up the freelance work |
| **How we work** | Discover, plan and design, build and deploy, launch and support |
| **Packages** | Starter site, business site with cloud hosting, web app with AWS backend |
| **FAQ and contact** | Common questions and a form that opens an email with the details filled in |

## Featured work

- **[AABHA](https://dbsko5bhpx48x.cloudfront.net)** is a catalogue and ordering site for a handmade candle studio. It has filters, search and a cart that sends the order to WhatsApp. It runs on S3 and CloudFront. [Code](https://github.com/rits1309/aabha-candle-studio)
- **[CloudOps AI Assistant](https://github.com/rits1309/AWS-Infrastructure-Troubleshooting-Chatbot)** is a chat web app on Amazon Bedrock that helps engineers diagnose AWS and Kubernetes issues from runbooks.
- **[The Mind Commons](https://d17i47re33d9d2.cloudfront.net)** is a client website for a mental health and wellbeing collective. It runs on S3 and CloudFront, managed with Terraform. The code is private to protect the client's work.

## How the site is built

- **Plain HTML, CSS and JavaScript.** There is no framework and no build step, so pages stay fast and easy to maintain.
- **Light and dark themes** that remember the visitor's choice.
- **Accessible by default.** It has a skip link, visible focus states, keyboard-friendly FAQ and menu, and respects reduced-motion settings.
- **Responsive layout** from phone to wide desktop.
- **Contact form without a server.** The static site builds a `mailto:` link from the form fields.

## Project structure

```text
.
├── index.html          # Page content and structure
├── styles.css          # Design system, layout and themes
├── script.js           # Theme toggle, menu, copy email, contact form, scroll reveal
├── assets/
│   ├── preview.png     # Screenshot used in this README
│   └── Ritushree_Dutta_DevSecOpS.pdf
└── .github/workflows/
    └── deploy.yml      # Secret scan, validation and GitHub Pages deploy
```

## Deployment

Every push to `main` runs the pipeline in `.github/workflows/deploy.yml`:

1. **Gitleaks** scans the history for leaked secrets.
2. **Validation** checks the JavaScript syntax (`node --check`) and lints the HTML (`htmlhint`).
3. **Deploy** publishes the site to GitHub Pages.

Pull requests run the scan and validation but don't deploy.

## Run it locally

```bash
git clone https://github.com/rits1309/rits1309.github.io.git
cd rits1309.github.io
python -m http.server 8080
```

Open <http://localhost:8080>.

## Work with me

Tell me about your project and I'll reply with questions and a rough plan. The first call is free.

- Email: [ritu.dutta1309@gmail.com](mailto:ritu.dutta1309@gmail.com)
- WhatsApp: [+91 62908 40963](https://wa.me/916290840963)
- LinkedIn: [duttaritushree](https://www.linkedin.com/in/duttaritushree)
- GitHub: [@rits1309](https://github.com/rits1309)

---

<div align="center">

Based in Bangalore, India. Working with clients remotely.

</div>
