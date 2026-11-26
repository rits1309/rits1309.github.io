# Ritushree Dutta — DevSecOps & Cloud Engineer

> **Location:** Bangalore, India  
> **Phone:** +91-6290840963  
> **Email:** ritu.dutta1309@gmail.com  
> **GitHub:** https://github.com/rits1309  
> **LinkedIn:** https://www.linkedin.com/in/duttaritushree

---

## Bio

DevSecOps & Cloud Engineer specializing in credential-free CI/CD pipelines, Kubernetes GitOps, multi-account AWS security hardening, and multi-tenant AI agent infrastructure. Focused on shifting security left, automating compliance at scale, and building resilient, cost-efficient cloud platforms.

---

## Key Metrics

- **1,000+** AWS Security Hub findings remediated across IAM, networking, and encryption
- **10,000+** AWS resources auto-tagged across **20–25 AWS accounts**
- **100+** EC2 instances automated for patching with **~98% SLA**
- **~10%** Amazon EKS compute cost reduction via scheduling & rightsizing
- **~180** Python files + Terraform IaC scanned automatically on every PR before merge
- **0** long-lived AWS IAM access keys in CI/CD (100% OIDC federation)

---

## Featured Case Studies

### 1. PR-Level DevSecOps Pipeline & Credential-Free CI
**Stack:** `GitHub Actions` · `OIDC` · `Semgrep` · `Checkov` · `Ruff` · `Gitleaks` · `Trivy` · `SBOM` · `SARIF`  
**Repo:** https://github.com/rits1309/devsecops-github-actions-template

- **Problem:** Engineering teams relied on long-lived static AWS IAM credentials in CI secrets and lacked automated pre-merge security gates for Python services, Terraform IaC, and container dependencies.
- **Architecture / Solution:** Designed a reusable GitHub Actions DevSecOps pipeline using short-lived OIDC federation to assume scoped AWS IAM roles. Integrated parallel pre-merge gates—Gitleaks for secret detection, Ruff for Python linting, Semgrep for SAST, Checkov for Terraform misconfigurations, and Trivy for container/filesystem vulnerabilities—generating CycloneDX SBOMs and uploading unified SARIF reports to GitHub Security.
- **Measurable Impact:** Eliminated long-lived AWS keys across CI workflows; automated security and quality scanning across ~180 Python files and Terraform modules before every merge.

---

### 2. Multi-Tenant AI Agent Isolation (Amazon Bedrock AgentCore)
**Stack:** `Amazon Bedrock AgentCore` · `Amazon Cognito` · `JWT Authorizers` · `AWS KMS` · `IAM` · `Amazon S3` · `GitHub Actions`

- **Problem:** Multi-tenant AI workloads required strict isolation between coach and member agent personas, while heavy ECR container build pipelines slowed down agent deployment velocity.
- **Architecture / Solution:** Implemented tenant-aware authentication and authorization using Amazon Cognito and JWT Authorizers mapped to scoped IAM execution policies and KMS customer-managed encryption keys. Replaced slow Docker/ECR build-and-push cycles with versioned, immutable S3 deployment artifacts orchestrated via GitHub Actions.
- **Measurable Impact:** Enforced strict tenant and token isolation between coach and member agents; eliminated ECR container build overhead with fast, versioned S3 deployments.

---

### 3. EKS GitOps, Cost Optimization & Patch Automation
**Stack:** `Amazon EKS` · `ArgoCD` · `IRSA` · `Kubernetes Network Policies` · `Python (boto3)` · `AWS Lambda` · `EventBridge` · `Bash` · `AWS SSM`  
**Repos:** https://github.com/rits1309/terraform-eks-gitops-starter · https://github.com/rits1309/aws-python-automation

- **Problem:** Kubernetes workloads needed declarative GitOps delivery and pod-level least-privilege security, while multi-account AWS environments suffered from untagged resources, idle non-prod compute costs, and manual EC2 patching.
- **Architecture / Solution:** Bootstrapped EKS clusters with ArgoCD for GitOps continuous delivery, IAM Roles for Service Accounts (IRSA), and Kubernetes Network Policies for pod-to-pod segmentation. Built event-driven Python (`boto3`) Lambda functions triggered by EventBridge to enforce resource tagging and schedule off-hours EKS/EC2 scaling, paired with AWS SSM Run Command & Patch Manager automation.
- **Measurable Impact:** Achieved ~10% EKS cost reduction, automated tagging across 10,000+ resources spanning 20–25 AWS accounts, and automated patching for 100+ EC2 instances at ~98% SLA.

---

### 4. AWS Migration & Well-Architected Security Hardening
**Stack:** `Terraform` · `AWS CodePipeline` · `CodeBuild` · `CodeDeploy` · `AWS Security Hub` · `Docker`

- **Problem:** Workloads migrating to AWS required repeatable infrastructure provisioning, automated CI/CD delivery, and remediation of accumulated security posture findings to align with AWS Well-Architected best practices.
- **Architecture / Solution:** Codified target AWS infrastructure in modular Terraform and built automated container/application release pipelines using CodePipeline, CodeBuild, and CodeDeploy. Conducted systematic AWS Security Hub posture assessments, prioritizing and remediating findings across IAM least privilege, VPC/security group segmentation, and KMS encryption at rest and in transit.
- **Measurable Impact:** Remediated 1,000+ AWS Security Hub findings across IAM, networking, and encryption while establishing repeatable Terraform + CodePipeline delivery.

---

## Skills & Certifications

### Technical Skills
- **CI/CD:** GitHub Actions, OIDC Federation, ArgoCD, AWS CodePipeline, CodeBuild, CodeDeploy
- **Security:** Semgrep, Checkov, Gitleaks, Trivy, SBOM (CycloneDX), SARIF, AWS Security Hub, KMS, IAM, IRSA, Cognito / JWT
- **IaC:** Terraform (Modular), AWS CloudFormation
- **Kubernetes:** Amazon EKS, ArgoCD GitOps, Network Policies, IRSA, Docker
- **Scripting:** Python (`boto3`), Go, Bash
- **AI & Automation:** Amazon Bedrock AgentCore, AWS Lambda, Amazon EventBridge, AWS SSM
- **Observability:** Amazon CloudWatch, AWS Security Hub, SARIF Security Dashboards

### Certifications
- **AWS Certified Solutions Architect – Professional (AWS SAP)**
- **AWS Certified Solutions Architect – Associate (AWS SAA)**
- **HashiCorp Certified: Terraform Associate**

---

## Experience

### Stovl Consulting — Cloud & DevSecOps Engineer
- Built PR-level DevSecOps pipelines with OIDC, Semgrep, Checkov, Gitleaks, Trivy, SBOM, and SARIF reporting.
- Architected multi-tenant AI agent isolation on Amazon Bedrock AgentCore with Cognito, JWT Authorizers, KMS, and versioned S3 deployments.
- Automated EKS GitOps (ArgoCD, IRSA, Network Policies), multi-account AWS tagging (10,000+ resources), and SSM EC2 patching (~98% SLA).

### CloudThat Technology — Cloud Engineer → Research Associate
- Progressed from Research Associate to Cloud Engineer, delivering AWS migrations and Well-Architected security hardening.
- Provisioned infrastructure with Terraform, containerized applications with Docker, and built CI/CD pipelines with AWS CodePipeline/CodeBuild/CodeDeploy.
- Remediated 1,000+ AWS Security Hub findings across IAM, networking, and encryption.
