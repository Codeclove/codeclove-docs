# Shortcode Reference

CodeClove School Management Pro provides frontend shortcodes to embed public admissions forms, applicant tracking widgets, staff onboarding portals, and the student/guardian self-service portal onto any WordPress page, post, or block layout.

---

## 1. Summary of Available Shortcodes

| Shortcode | Purpose | Target Audience |
|---|---|---|
| `[codeclove_admission_form]` | Embeds the complete online student admission registration form with document uploads. | Prospective Parents / Students |
| `[codeclove_inquiry_form]` | Embeds a lightweight prospective inquiry form capturing contact info and grade of interest. | Prospective Parents |
| `[codeclove_application_status]` | Embeds a reference tracking lookup tool for applicants to check their admission progress. | Prospective Applicants |
| `[codeclove_staff_application_form]` | Embeds a public employment application form with resume/CV upload. | Job Candidates / Faculty Applicants |
| `[codeclove_staff_application_status]` | Embeds a status lookup widget for staff candidates to check hiring pipeline status. | Job Candidates |
| `[codeclove_portal]` | Mounts the student and guardian self-service portal. Shows a login form to guests and the full portal SPA to authenticated users. | Students / Guardians |

---

## 2. Detailed Shortcode Reference

### `[codeclove_admission_form]`

Renders the full multi-step admission application form.

```text
[codeclove_admission_form]
```

#### Supported Attributes
* `class_id` *(optional, integer)*: Pre-selects a specific class or restricts the application form to one grade level (e.g., `[codeclove_admission_form class_id="4"]`).
* `session_id` *(optional, integer)*: Explicitly targets a specific academic session ID if multiple sessions are accepting enrollments.
* `redirect_url` *(optional, string)*: Custom thank-you page URL to redirect applicants after successful submission (e.g., `[codeclove_admission_form redirect_url="/thank-you/"]`).

---

### `[codeclove_inquiry_form]`

Renders a simplified inquiry form suitable for landing pages or sidebar widgets.

```text
[codeclove_inquiry_form]
```

#### Supported Attributes
* `redirect_url` *(optional, string)*: Custom URL to redirect after submission.
* `show_notes` *(optional, boolean)*: `true` or `false`. Toggles display of the open message/query textarea field (default: `true`).

---

### `[codeclove_application_status]`

Renders an applicant lookup form requiring the **Application Reference Number** and **Applicant Date of Birth** (or registered phone number).

```text
[codeclove_application_status]
```

When submitted, it displays:
* Current pipeline stage (*Submitted*, *Under Review*, *Interview Scheduled*, *Accepted*, *Admitted*).
* Important date notices (interview schedule, fee payment deadline).
* Official applicant feedback notes from admissions desk.

---

### `[codeclove_staff_application_form]`

Renders the teacher and faculty employment application form.

```text
[codeclove_staff_application_form]
```

#### Fields Captured
* Personal Information (Full Name, Email, Phone, Address).
* Highest Qualification and Teaching Experience (Years).
* Department of Interest / Target Subject.
* Resume / CV File Upload (PDF, DOCX).
* Cover Letter.

---

### `[codeclove_staff_application_status]`

Enables job applicants to track their hiring progress:

```text
[codeclove_staff_application_status]
```

---
### `[codeclove_portal]`

Mounts the CodeClove School Management Pro student and guardian self-service portal on any page.

```text
[codeclove_portal]
```

**Guest behavior:** Renders a branded login card. Failed login attempts redirect back to the same page with an error notice.

**Authenticated behavior:** Loads the full React portal application (served from the compiled production build). The admin bar is automatically hidden for users with the `codeclove_guardian` or `codeclove_student` role.

The portal page URL should be set under **School Management Pro > Settings** so that login redirects resolve correctly.

---


## 3. Embedding Shortcodes in WordPress

### In Gutenberg Block Editor
1. In your WordPress admin, create or edit a Page (**Pages > Add New Page**).
2. Click the `+` block inserter icon.
3. Search for **Shortcode** and insert the Shortcode block.
4. Paste the desired shortcode (e.g., `[codeclove_admission_form]`).
5. Click **Publish** or **Update**.

### In Classic Editor or Page Builders
Paste the shortcode directly into any text, HTML, or shortcode widget element within Elementor, Divi, Beaver Builder, or the Classic WordPress editor.
