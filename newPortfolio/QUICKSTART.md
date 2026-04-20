# Quick Start Guide

## 🚀 5-Minute Setup

### Step 1: Open Locally
```bash
# Clone the repository
git clone <your-repo-url>
cd newPortfolio

# Option A: Direct open (Windows)
start index.html

# Option B: Direct open (Mac)
open index.html

# Option C: Python server
python -m http.server 8000
# Visit: http://localhost:8000
```

### Step 2: Customize Your Information
1. Open `index.html`
2. Replace "Your Name" with your actual name
3. Update the hero subtitle roles in `js/script.js`
4. Update email address in contact section
5. Update social links to your profiles

### Step 3: Add Your Projects
1. Open `js/script.js`
2. Find the `projects` array
3. Add/modify project objects:
```javascript
{
    title: 'My Project',
    description: 'What it does...',
    tags: ['Tech1', 'Tech2'],
    category: 'fullstack', // frontend, backend, fullstack
    liveLink: 'https://...',
    githubLink: 'https://...'
}
```

### Step 4: Deploy to Netlify

**Easy Way - Drag & Drop:**
1. Go to [netlify.com](https://netlify.com)
2. Login/Signup
3. Drag the `newPortfolio` folder to Netlify
4. Done! You have a live site

**Git Way - Better:**
1. Push to GitHub
2. On Netlify: "New site from Git"
3. Connect GitHub → Select repo
4. Deploy!

---

## 📝 Key Files to Edit

| File | What to Change |
|------|----------------|
| `index.html` | Personal info, about, skills, social links |
| `js/script.js` | Projects array, typing animation roles |
| `css/style.css` | Colors, fonts, spacing (CSS variables) |

## 🎨 Customization Examples

### Change Primary Color
In `css/style.css`:
```css
:root {
    --accent: #0066ff;        /* Change this */
    --accent-hover: #0052cc;  /* And this */
}
```

### Change Font
In `index.html`, modify the Google Fonts link:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap">
```

### Add More Skills
In `index.html`, add to skills section:
```html
<span class="skill-tag">Your Skill</span>
```

## ✅ Pre-Deployment Checklist

- [ ] Updated name and email
- [ ] Added real projects
- [ ] Changed color scheme (optional)
- [ ] Updated social links
- [ ] Tested on mobile
- [ ] Tested dark mode
- [ ] Fixed any broken links
- [ ] Checked all text for typos

## 🔗 Resources

- **Netlify Docs**: https://docs.netlify.com/
- **Google Fonts**: https://fonts.google.com/
- **Color Picker**: https://www.color-hex.com/
- **Emoji Picker**: https://emoji-picker.com/

## 📞 Common Issues

**Q: Dark mode not saving?**
A: Check if localStorage is enabled in browser

**Q: Projects not showing?**
A: Verify the projects array syntax in js/script.js

**Q: Netlify shows 404?**
A: Ensure all files are in correct directories

**Q: Mobile menu not working?**
A: Clear browser cache and reload

## 🎯 Next Steps

1. ✅ Customize everything
2. ✅ Deploy to Netlify
3. ✅ Share your portfolio
4. ✅ Keep projects updated
5. ✅ Monitor Netlify analytics

---

**Happy coding! Your portfolio is ready to impress! 🚀**
