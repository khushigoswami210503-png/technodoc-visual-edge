# React Project Deployment Process Guide

Complete guide for deploying React projects to cPanel using API authentication.

---

## Quick Reference

### Server Details
- **Server IP:** 43.225.55.146:2083
- **Username:** wmdtest
- **API Token:** 4OJP82QW96Q939HBXCHG5NQIWO81V041
- **Domain:** test.webmydrive.com
- **Deployment Path:** /home4/wmdtest/public_html
---

## Scenario 1: Deploy New Project to Root

### When to Use
- Replacing the current website completely
- First-time deployment
- Want project at: `https://test.webmydrive.com/`

### Process

**Step 1: Backup Current Project (Optional)**
- Run: `node backup-current-project.cjs`
- Creates timestamped backup in `/home4/wmdtest/backups/`
- Safe to skip if current project not needed

**Step 2: Prepare New Project**
- Configure `vite.config.ts` → Set `base: "/"`
- Ensure `.htaccess` configured for root deployment
- Build project: `npm run build`
- Verify `dist/` folder created

**Step 3: Clear Old Files (Recommended)**
- Run: `node clear-root.cjs`
- Removes all files except `.htaccess`, `cgi-bin`, `.well-known`
- Prevents old files from interfering

**Step 4: Deploy New Project**
- Run: `node deploy-to-root.cjs`
- Uploads all files from `dist/` folder
- Preserves directory structure
- Updates `.htaccess` if needed

**Step 5: Verify Deployment**
- Run: `node diagnose-404.cjs`
- Check all routes loading correctly
- Visit: `https://test.webmydrive.com/`

### Expected Result
```
https://test.webmydrive.com/          → Home Page
https://test.webmydrive.com/about     → About Page
https://test.webmydrive.com/services  → Services Page
```

---

## Scenario 2: Deploy Project to Subdirectory

### When to Use
- Adding a second/third project to same domain
- Want multiple independent projects
- Need different projects at different URLs

### Example Structure
```
Root Project:       https://test.webmydrive.com/
Second Project:     https://test.webmydrive.com/portfolio/
Third Project:      https://test.webmydrive.com/admin/
Fourth Project:     https://test.webmydrive.com/blog/
```

### Process

**Step 1: Choose Subdirectory Name**
- Examples: `portfolio`, `admin`, `blog`, `project2`
- Use lowercase, no spaces
- Use hyphens for multi-word: `admin-panel`

**Step 2: Configure Project**
- Update `vite.config.ts` → Set `base: "/subdirectory-name/"`
- Create `public/.htaccess` → Set `RewriteBase /subdirectory-name/`
- Ensure trailing slashes match

**Step 3: Update Deployment Script**
- Edit `deploy-to-subdirectory.cjs`
- Change `subdirectory: 'project2'` to your chosen name
- Update `targetPath` accordingly

**Step 4: Update Root .htaccess**
- Add exclusion for new subdirectory
- Prevents root from intercepting subdirectory routes

**Step 5: Build and Deploy**
- Build: `npm run build`
- Deploy: `node deploy-to-subdirectory.cjs`
- Creates subdirectory automatically if needed

**Step 6: Verify**
- Visit: `https://test.webmydrive.com/subdirectory-name/`
- Test all routes within subdirectory

### Expected Result
```
Root stays unchanged:
https://test.webmydrive.com/          → Root Project Home

New subdirectory works independently:
https://test.webmydrive.com/portfolio/        → Portfolio Home
https://test.webmydrive.com/portfolio/about   → Portfolio About
```

---

## Key Configuration Files

### 1. vite.config.ts
**Purpose:** Controls how Vite builds the project

**For Root Deployment:**
- Set `base: "/"`

**For Subdirectory Deployment:**
- Set `base: "/subdirectory-name/"`
- Must include leading and trailing slashes

### 2. .htaccess
**Purpose:** Apache server configuration for routing

**Root .htaccess:**
- Handles SPA routing for root project
- Must exclude subdirectories
- Preserves cPanel PHP handler

**Subdirectory .htaccess:**
- Each subdirectory needs its own
- Set `RewriteBase` to match subdirectory
- Place in `public/` folder before build

### 3. Deployment Scripts
**Purpose:** Automate file upload to cPanel

**deploy-to-root.cjs:**
- Uploads to `/home4/wmdtest/public_html/`
- For root deployment only

**deploy-to-subdirectory.cjs:**
- Uploads to `/home4/wmdtest/public_html/subdirectory/`
- Configurable subdirectory name
- Creates directories as needed

### 4. React Router Configuration
**Purpose:** Client-side routing

**For Root:**
- No special configuration needed
- Routes work as-is: `/about`, `/services`

**For Subdirectory:**
- Add `basename` prop to BrowserRouter (optional with Vite base)
- Vite automatically adjusts asset paths

---

## Common Tasks

### Replace Existing Website
```
1. node backup-current-project.cjs
2. node clear-root.cjs
3. npm run build
4. node deploy-to-root.cjs
```

### Add New Subdirectory Project
```
1. Update vite.config.ts (base path)
2. Create public/.htaccess (rewrite base)
3. Update deploy-to-subdirectory.cjs (subdirectory name)
4. Update root .htaccess (add exclusion)
5. npm run build
6. node deploy-to-subdirectory.cjs
```

### Fix Routing Issues
```
1. node run-fix-htaccess.cjs
```

### Check Deployment Status
```
1. node diagnose-404.cjs
```

---

## Project Structure Examples

### Single Project (Root Only)
```
Server: /home4/wmdtest/public_html/
├── index.html
├── assets/
│   ├── index-HASH.js
│   └── index-HASH.css
├── .htaccess
└── favicon.ico

URL: https://test.webmydrive.com/
```

### Multiple Projects (Root + Subdirectories)
```
Server: /home4/wmdtest/public_html/
├── index.html              (Root Project)
├── assets/
├── .htaccess              (Root routing)
├── portfolio/             (Project 2)
│   ├── index.html
│   ├── assets/
│   └── .htaccess
├── admin/                 (Project 3)
│   ├── index.html
│   ├── assets/
│   └── .htaccess
└── blog/                  (Project 4)
    ├── index.html
    ├── assets/
    └── .htaccess

URLs:
- https://test.webmydrive.com/           (Root)
- https://test.webmydrive.com/portfolio/ (Project 2)
- https://test.webmydrive.com/admin/     (Project 3)
- https://test.webmydrive.com/blog/      (Project 4)
```

---

## Troubleshooting

### Issue: 404 Error on Routes
**Symptoms:** Home page works, but `/about` shows 404

**Cause:** .htaccess not configured correctly

**Fix:** Run `node run-fix-htaccess.cjs`

---

### Issue: Blank White Page
**Symptoms:** Page loads but shows nothing

**Diagnosis:**
1. Open browser Developer Tools (F12)
2. Check Console tab for JavaScript errors
3. Check Network tab for failed file loads
4. Check Elements tab - is `<div id="root">` empty?

**Common Causes:**
- JavaScript file not found (wrong filename)
- CSS file not found
- React component error
- Wrong asset paths

**Fix:** Run `node diagnose-404.cjs` to check deployed files

---

### Issue: Assets Not Loading
**Symptoms:** Content appears without styling, or images missing

**Cause:** Incorrect base path or missing files

**Fix:**
1. Check `vite.config.ts` base path matches deployment
2. Verify files uploaded: `node diagnose-404.cjs`
3. Check browser Network tab for 404s

---

### Issue: Subdirectory Returns 404
**Symptoms:** `https://test.webmydrive.com/portfolio/` shows 404

**Causes & Fixes:**
- Subdirectory not created → Re-run deployment script
- .htaccess missing → Check `public/.htaccess` exists before build
- Root .htaccess intercepting → Add exclusion for subdirectory
- Wrong RewriteBase → Must match subdirectory name exactly

---

### Issue: Old Version Still Showing
**Symptoms:** Deployed but old website still appears

**Causes & Fixes:**
- Browser cache → Hard refresh (Ctrl+Shift+R)
- Old files not replaced → Use `clear-root.cjs` first
- Wrong server files → Check with `diagnose-404.cjs`

---

## Deployment Checklist

### Before Deployment
- [ ] Project builds successfully (`npm run build`)
- [ ] `dist/` folder contains all files
- [ ] `vite.config.ts` base path correct
- [ ] `.htaccess` configured correctly
- [ ] Deployment script updated (if subdirectory)

### After Deployment
- [ ] All files uploaded successfully
- [ ] Home page loads
- [ ] All routes work (no 404s)
- [ ] Assets load (CSS, JS, images)
- [ ] No console errors in browser

### For Subdirectory
- [ ] Subdirectory .htaccess created
- [ ] Root .htaccess excludes subdirectory
- [ ] Base path includes leading/trailing slashes
- [ ] RewriteBase matches subdirectory exactly

---

## Best Practices

### 1. Always Backup
- Backup before replacing root project
- Keep previous version until new one verified
- Backups stored in `/home4/wmdtest/backups/`

### 2. Test Locally First
- Run `npm run build` and test with `npx serve dist`
- Verify all routes work before deploying
- Check for console errors

### 3. Clear Before Deploy
- Use `clear-root.cjs` when replacing root project
- Prevents file conflicts
- Ensures clean deployment

### 4. Verify After Deploy
- Check all routes manually
- Use `diagnose-404.cjs` for verification
- Test on different browsers/devices

### 5. Subdirectory Management
- Keep subdirectory names consistent
- Document which project is where
- Each project is completely independent

---

## Multiple Projects Strategy

### When to Use Root
- Main website/business site
- Most important project
- Highest traffic expected

### When to Use Subdirectories
- Secondary projects
- Internal tools (admin panels)
- Different services/products
- Portfolio sections
- Testing/staging versions

### Benefits of Subdirectories
- ✅ Multiple projects on one domain
- ✅ Independent codebases
- ✅ Different React versions possible
- ✅ Separate deployments
- ✅ Isolated routing
- ✅ No interference between projects

### Limitations
- ⚠️ Longer URLs
- ⚠️ Each has own .htaccess to manage
- ⚠️ Must coordinate root .htaccess
- ⚠️ More complex initial setup

---

## Quick Command Reference

| Task | Command |
|------|---------|
| Build project | `npm run build` |
| Deploy to root | `node deploy-to-root.cjs` |
| Deploy to subdirectory | `node deploy-to-subdirectory.cjs` |
| Backup current | `node backup-current-project.cjs` |
| Clear root files | `node clear-root.cjs` |
| Fix .htaccess | `node run-fix-htaccess.cjs` |
| Diagnose deployment | `node diagnose-404.cjs` |
| Check assets | `node check-page-render.cjs` |

---

## Important Notes

### API Token Security
- ⚠️ Never commit API tokens to public repositories
- Store in environment variables for production
- Rotate tokens periodically
- This token has full file management permissions

### .htaccess Critical
- Must preserve cPanel's PHP handler at top
- Don't delete manually via cPanel
- Always backup before modifying
- Use provided fix script if overwritten

### cPanel Behavior
- cPanel may regenerate .htaccess
- This overwrites custom rules
- Use `fix-htaccess.php` script to restore
- Keep backup of correct .htaccess

### React Router SPA
- All routes must go through index.html
- .htaccess handles this redirection
- Without proper .htaccess, routes return 404
- Each subdirectory needs its own routing

---

## Support & Resources

### For Deployment Issues
- Check this guide first
- Run diagnostic scripts
- Verify configuration files
- Check browser console

### For React Issues
- React Router documentation
- Vite documentation
- Browser developer tools

### For cPanel Issues
- cPanel API documentation
- Verify credentials
- Check server status
- Contact hosting support

---

## Deploying 3 Projects to One Domain

### Overview
Deploy three independent React projects to the same domain, each in its own subdirectory.

### Example Setup

**Project 1: Dr. Ila's Serene Haven**
- Folder: `dr-ila-serene-haven`
- URL: `https://test.webmydrive.com/dr-ila-serene-haven/`
- Path: `/home4/wmdtest/public_html/dr-ila-serene-haven/`

**Project 2: Mutual Fund Advisor (Financial Services Platform)**
- Type: Financial Advisory & Investment Website
- Folder: `mutual-fund-advisor`
- URL: `https://test.webmydrive.com/mutual-fund-advisor/`
- Path: `/home4/wmdtest/public_html/mutual-fund-advisor/`
- Features: Investment Tools, Portfolio Management, Market Analysis, Client Dashboard

**Project 3: Admin Dashboard (Management Control Panel)**
- Type: Internal Administrative & Analytics Tool
- Folder: `admin-dashboard`
- URL: `https://test.webmydrive.com/admin-dashboard/`
- Path: `/home4/wmdtest/public_html/admin-dashboard/`
- Features: User Management, System Analytics, Reports, Settings, Monitoring

### Server Structure
```
/home4/wmdtest/public_html/
├── .htaccess                           (Root - handles all routing)
├── dr-ila-serene-haven/               (Project 1: Ayurveda Clinic)
│   ├── index.html
│   ├── assets/
│   │   ├── index-HASH.js
│   │   └── index-HASH.css
│   ├── favicon.ico
│   └── .htaccess
├── mutual-fund-advisor/               (Project 2: Financial Services)
│   ├── index.html
│   ├── assets/
│   ├── favicon.ico
│   └── .htaccess
└── admin-dashboard/                   (Project 3: Admin Panel)
    ├── index.html
    ├── assets/
    ├── favicon.ico
    └── .htaccess
```

---

### Step-by-Step: Deploy All 3 Projects

#### Phase 1: Prepare Root .htaccess

**Purpose:** Configure root to allow all 3 subdirectories

**Root .htaccess content:**
```
Must exclude all 3 subdirectories:
- RewriteCond %{REQUEST_URI} !^/dr-ila-serene-haven/
- RewriteCond %{REQUEST_URI} !^/mutual-fund-advisor/
- RewriteCond %{REQUEST_URI} !^/admin-dashboard/
```

**Action:** Run `node run-fix-htaccess.cjs` (modified for 3 projects)

---

#### Phase 2: Deploy Project 1 (Dr. Ila's Serene Haven)

**Step 1: Configure Project**
- Open `vite.config.ts`
- Set: `base: "/dr-ila-serene-haven/"`

**Step 2: Create Subdirectory .htaccess**
- Create: `public/.htaccess`
- Set: `RewriteBase /dr-ila-serene-haven/`

**Step 3: Update Deployment Script**
- Edit: `deploy-to-subdirectory.cjs`
- Set: `subdirectory: 'dr-ila-serene-haven'`
- Set: `targetPath: '/home4/wmdtest/public_html/dr-ila-serene-haven'`

**Step 4: Build & Deploy**
```bash
npm run build
node deploy-to-subdirectory.cjs
```

**Step 5: Verify**
- Visit: `https://test.webmydrive.com/dr-ila-serene-haven/`
- Test routes: `/about`, `/services`, `/contact`

---

#### Phase 3: Deploy Project 2 (Mutual Fund Advisor)

**Step 1: Navigate to Project 2 Folder**
```bash
cd /path/to/mutual-fund-advisor
```

**Step 2: Configure Project**
- Open `vite.config.ts`
- Set: `base: "/mutual-fund-advisor/"`

**Step 3: Create Subdirectory .htaccess**
- Create: `public/.htaccess`
- Set: `RewriteBase /mutual-fund-advisor/`

**Step 4: Copy Deployment Script**
- Copy `deploy-to-subdirectory.cjs` from Project 1
- Update credentials (same server)
- Set: `subdirectory: 'mutual-fund-advisor'`
- Set: `targetPath: '/home4/wmdtest/public_html/mutual-fund-advisor'`

**Step 5: Build & Deploy**
```bash
npm run build
node deploy-to-subdirectory.cjs
```

**Step 6: Verify**
- Visit: `https://test.webmydrive.com/mutual-fund-advisor/`
- Test all routes (dashboard, portfolio, analysis, etc.)

---

#### Phase 4: Deploy Project 3 (Admin Dashboard)

**Step 1: Navigate to Project 3 Folder**
```bash
cd /path/to/admin-dashboard
```

**Step 2: Configure Project**
- Open `vite.config.ts`
- Set: `base: "/admin-dashboard/"`

**Step 3: Create Subdirectory .htaccess**
- Create: `public/.htaccess`
- Set: `RewriteBase /admin-dashboard/`

**Step 4: Copy Deployment Script**
- Copy `deploy-to-subdirectory.cjs` from Project 1
- Update credentials (same server)
- Set: `subdirectory: 'admin-dashboard'`
- Set: `targetPath: '/home4/wmdtest/public_html/admin-dashboard'`

**Step 5: Build & Deploy**
```bash
npm run build
node deploy-to-subdirectory.cjs
```

**Step 6: Verify**
- Visit: `https://test.webmydrive.com/admin-dashboard/`
- Test all routes (users, analytics, reports, settings, etc.)

---

### Final Verification

**Check All 3 Projects:**
1. ✅ `https://test.webmydrive.com/dr-ila-serene-haven/` - Ayurveda Clinic
2. ✅ `https://test.webmydrive.com/mutual-fund-advisor/` - Financial Services
3. ✅ `https://test.webmydrive.com/admin-dashboard/` - Admin Panel

**Test Routing:**
- Each project's routes work independently
- No conflicts between projects
- Assets load correctly for each

**Check Root:**
- Visit: `https://test.webmydrive.com/`
- Should show: cPanel default page OR your chosen landing page

---

### Managing 3 Projects

#### Update Any Project

**To update Project 1 (Dr. Ila's):**
```bash
cd /path/to/dr-ila-serene-haven
# Make changes
npm run build
node deploy-to-subdirectory.cjs
```

**To update Project 2 (Mutual Fund Advisor):**
```bash
cd /path/to/mutual-fund-advisor
# Make changes
npm run build
node deploy-to-subdirectory.cjs
```

**To update Project 3 (Admin Dashboard):**
```bash
cd /path/to/admin-dashboard
# Make changes
npm run build
node deploy-to-subdirectory.cjs
```

**Key Point:** Each project deploys independently without affecting others.

---

#### Remove a Project

**To remove Project 2 (Mutual Fund Advisor):**
1. Run: `node clear-subdirectory.cjs` (specify `mutual-fund-advisor`)
2. Update root .htaccess (remove `mutual-fund-advisor` exclusion)

**Example:** If you want to remove the financial services platform and keep only the clinic and admin panel.

---

#### Add a Fourth Project

**Follow same process:**
1. Choose subdirectory name (e.g., `project4`)
2. Configure `vite.config.ts`: `base: "/project4/"`
3. Create `public/.htaccess`: `RewriteBase /project4/`
4. Update deployment script
5. Build and deploy
6. Update root .htaccess to exclude `/project4/`

---

### Configuration Summary for 3 Projects

| Setting | Project 1: Ayurveda Clinic | Project 2: Financial Services | Project 3: Admin Panel |
|---------|---------------------------|------------------------------|------------------------|
| **Project Name** | Dr. Ila's Serene Haven | Mutual Fund Advisor | Admin Dashboard |
| **Type** | Healthcare/Wellness | Financial Advisory | Internal Management |
| **Folder Name** | `dr-ila-serene-haven` | `mutual-fund-advisor` | `admin-dashboard` |
| **Vite Base** | `/dr-ila-serene-haven/` | `/mutual-fund-advisor/` | `/admin-dashboard/` |
| **RewriteBase** | `/dr-ila-serene-haven/` | `/mutual-fund-advisor/` | `/admin-dashboard/` |
| **Deployment Script** | `subdirectory: 'dr-ila-serene-haven'` | `subdirectory: 'mutual-fund-advisor'` | `subdirectory: 'admin-dashboard'` |
| **Target Path** | `public_html/dr-ila-serene-haven` | `public_html/mutual-fund-advisor` | `public_html/admin-dashboard` |
| **URL** | `test.webmydrive.com/dr-ila-serene-haven/` | `test.webmydrive.com/mutual-fund-advisor/` | `test.webmydrive.com/admin-dashboard/` |

---

### Root .htaccess for 3 Projects

**Must exclude all 3 subdirectories:**
```
RewriteCond %{REQUEST_URI} !^/dr-ila-serene-haven/
RewriteCond %{REQUEST_URI} !^/mutual-fund-advisor/
RewriteCond %{REQUEST_URI} !^/admin-dashboard/
```

**This ensures:**
- Root doesn't intercept subdirectory requests
- Each project handles its own routing
- All 3 projects work independently

---

### Benefits of 3-Project Setup

**✅ Independence**
- Each project has its own codebase
- Update one without affecting others
- Different React versions possible

**✅ Organization**
- Clear URL structure
- Easy to manage
- Easy to add/remove projects

**✅ Flexibility**
- Deploy on different schedules
- Different teams can work separately
- Test one project without affecting others

**✅ Cost Effective**
- Share one domain
- Share one cPanel account
- Share hosting resources

---

### Limitations to Consider

**⚠️ Shared Resources**
- All projects share server resources
- One project's traffic affects others
- Disk space shared

**⚠️ URL Length**
- Longer URLs than root deployment
- Example: `test.webmydrive.com/dr-ila-serene-haven/about`

**⚠️ Management Overhead**
- 3 separate builds required
- 3 separate deployments
- 3 .htaccess files to maintain

**⚠️ Root Domain Unused**
- `test.webmydrive.com/` shows default page
- Consider using root for main project

---

### Alternative: 1 Root + 2 Subdirectories

**Structure:**
- **Root:** Dr. Ila's Serene Haven at `https://test.webmydrive.com/`
- **Subdirectory 1:** Mutual Fund Advisor at `https://test.webmydrive.com/mutual-fund-advisor/`
- **Subdirectory 2:** Admin Dashboard at `https://test.webmydrive.com/admin-dashboard/`

**Benefits:**
- Main healthcare website has shorter, cleaner URL
- Root domain not wasted
- Still maintains separation between projects
- Primary business (clinic) gets priority URL

**Configuration:**
- Dr. Ila's Serene Haven: `base: "/"` (root deployment)
- Mutual Fund Advisor: `base: "/mutual-fund-advisor/"`
- Admin Dashboard: `base: "/admin-dashboard/"`

**Use Case:** When the Ayurveda clinic is your primary business and you want it at the main domain.

---

## Summary

### Root Deployment
**Use When:** Replacing main website
**Process:** Backup → Clear → Build → Deploy
**URL:** `https://test.webmydrive.com/`

### Subdirectory Deployment
**Use When:** Adding additional project
**Process:** Configure → Build → Deploy
**URL:** `https://test.webmydrive.com/subdirectory/`

### 3-Project Setup
**Use When:** Multiple independent projects on one domain
**Process:** Configure root .htaccess → Deploy each project separately
**Example URLs:**
- `https://test.webmydrive.com/dr-ila-serene-haven/` - Healthcare/Wellness Site
- `https://test.webmydrive.com/mutual-fund-advisor/` - Financial Services Platform
- `https://test.webmydrive.com/admin-dashboard/` - Internal Management Tool

### Key Success Factors
1. Correct `base` path in Vite config for each project
2. Matching `RewriteBase` in .htaccess for each project
3. Root .htaccess excludes all subdirectories
4. Proper deployment script configuration for each
5. Independent verification after each deployment

---

**Last Updated:** February 2026
**Version:** 1.2
**Domain:** test.webmydrive.com
**Multi-Project Setup:**
- Dr. Ila's Serene Haven (Ayurveda Clinic)
- Mutual Fund Advisor (Financial Services)
- Admin Dashboard (Management Panel)
