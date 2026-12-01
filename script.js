/**
 * TNECD Southern Middle Tennessee Resource Hub - Links & Contact Configuration
 * EDIT THIS OBJECT to update any website link, logo, email, or phone number.
 */
const LINKS = {
logos: {
tnecd: {
src: "assets/tnecd-logo.png",
alt: "Tennessee Department of Economic and Community Development - Tennessee: Experience High Volume",
url: "https://tnecd.com/",
},
tnworks: {
src: "assets/tnworks-logo.png",
alt: "TNWorks - Tennessee's Single Source for Workforce",
url: "https://www.tn.gov/tnworks.html",
},
},

incentives: [
{ label: "Incentives Flyer (PDF)", url: "https://tnecd.com/wp-content/uploads/2026/04/Incentives-Fact-Sheet.pdf", badge: "PDF" },
{ label: "Incentives & Grants Website", url: "https://tnecd.com/why-tennessee/incentives-grants/" },
{ label: "Tax Incentives FAQ (OpenECD)", url: "https://www.tn.gov/ecd/resources/openecd/openecd-tax-incentives.html" },
],

aboutTnecd: [
{ label: "TNECD Home", url: "https://tnecd.com/" },
{ label: "Certified Sites", url: "https://tnecd.com/certified-sites/" },
{ label: "County Profiles", url: "https://tnecd.com/county-profiles/" },
{ label: "Middle Tennessee", url: "https://tnecd.com/middle-tennessee/" },
{ label: "Business Support", url: "https://tnecd.com/business-support/" },
{ label: "Resources", url: "https://tnecd.com/resources/" },
{ label: "Tools", url: "https://tnecd.com/tools/" },
{ label: "FAQ", url: "https://tnecd.com/faq" },
{ label: "Meet the Team", url: "https://tnecd.com/meet-the-team/" },
{ label: "Newsroom", url: "https://tnecd.com/newsroom" },
],

workforce: [
{ label: "TNWorks Home", url: "https://www.tn.gov/tnworks.html" },
{ label: "TNWorks Programs", url: "https://www.tn.gov/tnworks/programs.html" },
{ label: "How TNWorks Can Help", url: "https://www.tn.gov/tnworks/about/how-we-can-help.html" },
{ label: "TNWorks FAQs", url: "https://www.tn.gov/tnworks/faqs.html" },
{ label: "Connect with TNWorks", url: "https://www.tn.gov/tnworks/lets-connect.html" },
],

afi: {
to: "greg.lowe@tn.gov",
cc: "john.hatfield@tn.gov",
subject: "AFI Request - [Company Name]",
body: [
"Hello Greg and John,",
"",
"We would like to confirm eligibility and request an Application for Incentives (AFI). Below are our project details:",
"",
"Company Name:",
"County:",
"Project Type (New / Expansion):",
"Estimated New Jobs:",
"Estimated Capital Investment:",
"Timeline:",
"Main Customers / Where Products Are Sold:",
"",
"Thank you,",
].join("\n"),
},

contacts: [
{
id: "john-hatfield",
initials: "JH",
firstName: "John",
lastName: "Hatfield",
name: "John Hatfield",
title: "Regional Director, Southern Middle Tennessee",
organization: "TNECD",
email: "john.hatfield@tn.gov",
phone: "615-290-2227",
phoneHref: "+16152902227",
vcardFilename: "John-Hatfield-TNECD.vcf",
photo: "assets/John%20Hatfield%20Photo.png",
},
{
id: "greg-lowe",
initials: "GL",
firstName: "Greg",
lastName: "Lowe",
name: "Greg Lowe",
title: "Business Development Consultant, Southern Middle Tennessee",
organization: "TNECD",
email: "greg.lowe@tn.gov",
phone: "615-795-8729",
phoneHref: "+16157958729",
vcardFilename: "Greg-Lowe-TNECD.vcf",
photo: "assets/Greg%20Lowe%20Photo.png",
},
],
};

(function initResourceHub() {
"use strict";

const ICONS = {
external:
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
email:
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
phone:
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.910a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
saveContact:
'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',
};

function setupLogoSlot(slotId, imgId, logoConfig) {
const slot = document.getElementById(slotId);
const img = document.getElementById(imgId);
if (slot && logoConfig.url) {
slot.href = logoConfig.url;
}
if (img) {
if (img.getAttribute("src") !== logoConfig.src) {
img.src = logoConfig.src;
}
img.alt = logoConfig.alt;
}
}

function renderLinkGrid(containerId, items) {
const container = document.getElementById(containerId);
if (!container || !Array.isArray(items)) return;
const fragment = document.createDocumentFragment();
items.forEach((item, index) => {
const anchor = document.createElement("a");
anchor.className = "link-card";
anchor.id = `${containerId}-link-${index + 1}`;
anchor.href = item.url;
anchor.target = "_blank";
anchor.rel = "noopener noreferrer";
const mainWrap = document.createElement("span");
mainWrap.className = "link-card-main";
const label = document.createElement("span");
label.className = "link-card-label";
label.textContent = item.label;
mainWrap.appendChild(label);
if (item.badge) {
const badge = document.createElement("span");
badge.className = "link-badge";
badge.textContent = item.badge;
mainWrap.appendChild(badge);
}
const srHint = document.createElement("span");
srHint.className = "sr-only";
srHint.textContent = " (opens in new tab)";
mainWrap.appendChild(srHint);
const iconWrap = document.createElement("span");
iconWrap.className = "link-card-icon";
iconWrap.innerHTML = ICONS.external;
anchor.appendChild(mainWrap);
anchor.appendChild(iconWrap);
fragment.appendChild(anchor);
});
container.replaceChildren(fragment);
}

function setupAfiButton() {
const btn = document.getElementById("request-afi-btn");
if (!btn || !LINKS.afi) return;
const { to, cc, subject, body } = LINKS.afi;
const params = [];
if (cc) {
params.push(`cc=${encodeURIComponent(cc)}`);
}
if (subject) {
params.push(`subject=${encodeURIComponent(subject)}`);
}
if (body) {
params.push(`body=${encodeURIComponent(body)}`);
}
btn.href = `mailto:${to}?${params.join("&")}`;
}

function formatTelHref(contact) {
if (!contact) return "tel:";
if (contact.phoneHref) {
return `tel:${contact.phoneHref}`;
}
const phone = contact.phone;
if (!phone) return "tel:";
const cleaned = phone.replace(/[^\d+]/g, "");
if (/^\d{10}$/.test(cleaned)) {
return `tel:+1${cleaned}`;
}
return `tel:${cleaned || phone}`;
}

function escapeVcardValue(value) {
return String(value || "")
.replace(/\\/g, "\\\\")
.replace(/\n/g, "\\n")
.replace(/;/g, "\\;")
.replace(/,/g, "\\,");
}

function downloadVcard(contact) {
const lines = [
"BEGIN:VCARD",
"VERSION:3.0",
`N:${escapeVcardValue(contact.lastName)};${escapeVcardValue(contact.firstName)};;;`,
`FN:${escapeVcardValue(contact.name)}`,
`ORG:${escapeVcardValue(contact.organization)}`,
`TITLE:${escapeVcardValue(contact.title)}`,
`TEL;TYPE=WORK,VOICE:${escapeVcardValue(contact.phone)}`,
`EMAIL;TYPE=WORK,INTERNET:${escapeVcardValue(contact.email)}`,
"END:VCARD",
];
const vcardContent = lines.join("\r\n") + "\r\n";
const blob = new Blob([vcardContent], { type: "text/vcard;charset=utf-8" });
const url = URL.createObjectURL(blob);
const tempLink = document.createElement("a");
tempLink.href = url;
tempLink.download = contact.vcardFilename || `${contact.id}.vcf`;
tempLink.style.display = "none";
document.body.appendChild(tempLink);
tempLink.click();
document.body.removeChild(tempLink);
setTimeout(() => URL.revokeObjectURL(url), 4000);
showToast(`Saved contact card for ${contact.name}`);
}

function renderContacts() {
const container = document.getElementById("contact-grid");
if (!container || !Array.isArray(LINKS.contacts)) return;
const fragment = document.createDocumentFragment();
LINKS.contacts.forEach((contact) => {
const card = document.createElement("article");
card.className = "contact-card";
card.id = `contact-card-${contact.id}`;
const header = document.createElement("div");
header.className = "contact-header";
let avatar;
if (contact.photo) {
avatar = document.createElement("img");
avatar.className = "contact-avatar contact-avatar--photo";
avatar.src = contact.photo;
avatar.alt = "Photo of " + contact.name;
avatar.width = 72;
avatar.height = 72;
avatar.loading = "lazy";
} else {
avatar = document.createElement("div");
avatar.className = "contact-avatar";
avatar.setAttribute("aria-hidden", "true");
avatar.textContent = contact.initials;
}
const identity = document.createElement("div");
const nameEl = document.createElement("h3");
nameEl.className = "contact-name";
nameEl.textContent = contact.name;
const titleEl = document.createElement("p");
titleEl.className = "contact-title";
titleEl.textContent = contact.title;
const orgEl = document.createElement("p");
orgEl.className = "contact-org";
orgEl.textContent = contact.organization;
identity.append(nameEl, titleEl, orgEl);
header.append(avatar, identity);
const details = document.createElement("div");
details.className = "contact-details";
const emailRow = document.createElement("div");
emailRow.className = "contact-detail-row";
emailRow.innerHTML = `<span class="contact-detail-label">Email</span>`;
const emailVal = document.createElement("span");
emailVal.className = "contact-detail-value";
emailVal.textContent = contact.email;
emailRow.appendChild(emailVal);
const phoneRow = document.createElement("div");
phoneRow.className = "contact-detail-row";
phoneRow.innerHTML = `<span class="contact-detail-label">Phone</span>`;
const phoneVal = document.createElement("span");
phoneVal.className = "contact-detail-value";
phoneVal.textContent = contact.phone;
phoneRow.appendChild(phoneVal);
details.append(emailRow, phoneRow);
const actions = document.createElement("div");
actions.className = "contact-actions";
const emailBtn = document.createElement("a");
emailBtn.className = "contact-btn contact-btn--primary";
emailBtn.id = `contact-email-${contact.id}`;
emailBtn.href = `mailto:${contact.email}`;
emailBtn.setAttribute("aria-label", `Email ${contact.name} at ${contact.email}`);
emailBtn.innerHTML = `${ICONS.email}<span>Email</span>`;
const callBtn = document.createElement("a");
callBtn.className = "contact-btn contact-btn--outline";
callBtn.id = `contact-call-${contact.id}`;
callBtn.href = formatTelHref(contact);
callBtn.setAttribute("aria-label", `Call ${contact.name} at ${contact.phone}`);
callBtn.innerHTML = `${ICONS.phone}<span>Call</span>`;
const saveBtn = document.createElement("button");
saveBtn.type = "button";
saveBtn.className = "contact-btn contact-btn--save";
saveBtn.id = `contact-save-${contact.id}`;
saveBtn.setAttribute("aria-label", `Save ${contact.name} as a contact card (.vcf)`);
saveBtn.innerHTML = `${ICONS.saveContact}<span>Save Contact</span>`;
saveBtn.addEventListener("click", () => downloadVcard(contact));
actions.append(emailBtn, callBtn, saveBtn);
card.append(header, details, actions);
fragment.appendChild(card);
});
container.replaceChildren(fragment);
}

let toastTimer = null;
function showToast(message) {
const toast = document.getElementById("status-toast");
if (!toast) return;
toast.textContent = message;
toast.classList.add("is-visible");
if (toastTimer) clearTimeout(toastTimer);
toastTimer = setTimeout(() => {
toast.classList.remove("is-visible");
}, 3000);
}

function setupQuickNavHighlight() {
const navLinks = Array.from(document.querySelectorAll(".quick-nav-link"));
if (!navLinks.length || typeof IntersectionObserver === "undefined") return;
const sectionMap = new Map();
navLinks.forEach((link) => {
const targetId = link.getAttribute("href")?.replace(/^#/, "");
const section = targetId ? document.getElementById(targetId) : null;
if (section) {
sectionMap.set(section, link);
}
});
const setActive = (activeLink) => {
navLinks.forEach((link) => {
if (link === activeLink) {
link.setAttribute("aria-current", "true");
} else {
link.removeAttribute("aria-current");
}
});
};
const observer = new IntersectionObserver(
(entries) => {
const visible = entries
.filter((entry) => entry.isIntersecting)
.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
if (visible.length > 0) {
const link = sectionMap.get(visible[0].target);
if (link) setActive(link);
}
},
{
rootMargin: "-80px 0px -65% 0px",
threshold: 0,
}
);
sectionMap.forEach((_link, section) => observer.observe(section));
}

document.addEventListener("DOMContentLoaded", () => {
setupLogoSlot("tnecd-logo-slot", "tnecd-logo-img", LINKS.logos.tnecd);
setupLogoSlot("tnworks-logo-slot", "tnworks-logo-img", LINKS.logos.tnworks);
renderLinkGrid("incentives-grid", LINKS.incentives);
renderLinkGrid("about-tnecd-grid", LINKS.aboutTnecd);
renderLinkGrid("workforce-grid", LINKS.workforce);
setupAfiButton();
renderContacts();
setupQuickNavHighlight();
});
})();
