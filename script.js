(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme toggle (defaults to Swiss Editorial Light)
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('portfolio-theme', 'light');
      } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('portfolio-theme', 'dark');
      }
    });
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Case study filter tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const caseRows = document.querySelectorAll('.case-row');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      caseRows.forEach((row) => {
        const categories = (row.getAttribute('data-category') || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        row.hidden = !match;
      });
    });
  });

  // Copy email button
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('ritu.dutta1309@gmail.com');
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 1800);
      } catch {
        copyBtn.textContent = 'Copy failed';
      }
    });
  }

  // Case study architecture modal data
  const CASE_STUDIES = {
    'case-1': {
      kicker: 'CASE 01 · ARCHITECTURE',
      title: 'AWS Infrastructure Troubleshooting Chatbot',
      nodes: [
        { title: 'Engineer Query', desc: 'Incident / Error Prompt' },
        { title: 'Chatbot UI', desc: 'Conversational Session' },
        { title: 'LLM Reasoning', desc: 'Diagnostic Workflow' },
        { title: 'AWS Context', desc: 'Logs · IAM · Networking' },
        { title: 'Remediation', desc: 'Guided Root-Cause Fix' },
      ],
      problem: 'Diagnosing AWS infrastructure incidents requires correlating signals across CloudWatch logs, IAM policies, VPC networking, and service consoles.',
      solution: 'Built an AI-powered troubleshooting chatbot to assist cloud engineers with structured AWS diagnostics and root-cause analysis.',
      impact: 'Streamlines AWS incident triage and operational troubleshooting through a unified conversational interface.',
    },
    'case-2': {
      kicker: 'CASE 02 · ARCHITECTURE',
      title: 'Modular AWS Cloud Infrastructure & DevSecOps Pipeline (Wanda AltCloud)',
      nodes: [
        { title: 'Cognito Auth', desc: 'JWT & Identity' },
        { title: 'API Gateway', desc: 'VPC Link Entry' },
        { title: 'ALB + VPC', desc: 'Private Subnets & SGs' },
        { title: 'ECS + ECR', desc: 'Container Workloads' },
        { title: 'RDS + KMS', desc: 'Encrypted Data Tier' },
      ],
      problem: 'Multi-environment AWS workloads (develop, uat, prod) required isolated Terraform workspaces, zero committed .tfvars, and pre-apply DevSecOps checks.',
      solution: 'Built 14 modular Terraform modules across networking, security, compute, database, storage, and auth, backed by S3 state, Gitleaks/Trivy scanning, and GitHub Actions.',
      impact: 'Repeatable multi-environment provisioning with runtime S3 .tfvars fetching, secret-leak prechecks, and verified end-to-end Cognito → ECS → RDS connectivity.',
    },
  };

  const modal = document.getElementById('arch-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalDiagram = document.getElementById('modal-diagram');
  const modalDetails = document.getElementById('modal-details');

  function openModal(id) {
    const data = CASE_STUDIES[id];
    if (!data || !modal) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;

    const flowHtml = data.nodes
      .map(
        (n) =>
          `<div class="arch-node"><strong>${n.title}</strong><span>${n.desc}</span></div>`
      )
      .join('<span class="arch-arrow" aria-hidden="true">→</span>');

    modalDiagram.innerHTML = `<div class="arch-flow">${flowHtml}</div>`;
    modalDetails.innerHTML = `
      <p><strong>Problem:</strong> ${data.problem}</p>
      <p><strong>Architecture / Solution:</strong> ${data.solution}</p>
      <p><strong>Measurable Impact:</strong> ${data.impact}</p>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-modal')));
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });
})();
