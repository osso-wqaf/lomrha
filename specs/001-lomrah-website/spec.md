# Feature Specification: Lomrah Website

**Feature Branch**: `001-lomrah-website`
**Created**: 2026-03-06
**Status**: Approved

## Site Structure
- Home
- Services (overview page)
  - Web Development
  - AI Solutions
  - n8n Automation
  - Web App Security (OWASP)
- About Us
- Contact
- Blog (optional)

## Global Elements
- **Header**: Logo, navigation links, CTA button "Get a Quote"
- **Footer**: Logo, quick links, social media icons (LinkedIn, GitHub, Twitter), copyright, privacy policy link

## Page Details

### Home Page
- **Hero Section**:
  - Headline: "Build Secure, Intelligent Web Solutions with Lomrah"
  - Subheadline: "We combine web development, AI, automation, and security to future-proof your business."
  - CTA Buttons: "Explore Services" (links to Services) and "Contact Us"
  - Background: abstract tech illustration or gradient

- **Services Overview**:
  - Display four cards with icons and short descriptions:
    1. **Web Development**: Custom websites, web apps, and e‑commerce solutions.
    2. **AI Solutions**: Integrate ChatGPT, computer vision, predictive models.
    3. **n8n Automation**: Connect your tools and automate workflows visually.
    4. **Web App Security**: OWASP audits, penetration testing, secure coding.
  - Each card links to its detailed service page.

- **Why Choose Lomrah**:
  - Three key points: "Expert Team", "Security First", "Tailored Solutions"
  - Each with icon and short paragraph.

- **Testimonials** (optional): Carousel with client quotes.

- **Call to Action**:
  - "Ready to start your project? Let's talk."
  - Button: "Get in Touch"

### Services Pages (4 separate pages)
Each service page should contain:
- Hero: Service name, brief intro
- Detailed description: what we offer, technologies used, benefits
- Case studies / examples (can be placeholder text)
- CTA: "Request a Consultation"

#### Web Development Page
- Technologies: React, Next.js, Node.js, Laravel, etc.
- Types: Corporate sites, SPAs, PWAs, e‑commerce.

#### AI Solutions Page
- Offerings: Chatbots, document analysis, recommendation engines.
- APIs used: OpenAI, Hugging Face, custom models.

#### n8n Automation Page
- Explain n8n as a low‑code automation tool.
- Show example workflows (screenshots or embedded n8n editor links).
- List common integrations: Slack, Google Sheets, CRM, etc.

#### Web App Security Page
- List OWASP Top 10 and how we address each.
- Services: code review, penetration testing, security training.
- Mention certifications or experience.

### About Us Page
- Company story, mission, values.
- Team (can be placeholder photos and bios).
- Why security and AI focus.

### Contact Page
- Contact form: name, email, company, message.
- Map (if physical location).
- Email: info@lomrah.com
- Phone: optional.

### Blog (optional)
- List of articles with titles, excerpts, dates.
- Individual article page with rich text.
- Categories: Web Dev, AI, n8n, Security.

## User Interactions
- Contact form submissions stored in DB and sent via email (Resend or Nodemailer).
- Form validation on client and server.
- Newsletter signup (optional).

## Content Placeholders
- For now, use lorem ipsum text where real content isn't ready.
- Images: use Unsplash placeholders or SVG illustrations.
