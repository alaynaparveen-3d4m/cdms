# CDMS Homepage Redesign - Quick Start Guide

## 🚀 Quick Start

### 1. Installation
The project is already configured. Just ensure dependencies are installed:
```bash
npm install
```

### 2. Environment Setup
Create or update `.env.local`:
```env
DATABASE_URL="file:./db/dev.db"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Database Setup
Initialize the database:
```bash
npm run db:push
npm run db:generate
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📚 Component Overview

### Home Page Sections
The homepage is composed of these main sections (in order):

1. **Navbar** - Fixed header with navigation
2. **Hero Section** - Welcome banner with CTA buttons
3. **About Section** - Institution info, vision, mission
4. **Departments Section** - 5 department cards
5. **Courses Section** - UG and PG programs
6. **Faculty Section** - Faculty member cards
7. **Events Section** - Announcements and events
8. **Contact Section** - Contact form and info
9. **Footer** - Links and copyright

### Login Flow
1. User clicks "Login" button
2. Selects role (Student/Faculty/Admin)
3. Enters username and password
4. Authenticates and redirects to dashboard

---

## 🔑 Demo Credentials

Test the system with these credentials:

### Student
- **Username:** student1
- **Password:** password

### Faculty
- **Username:** faculty1
- **Password:** password

### Admin
- **Username:** admin
- **Password:** password

*Note: Create these users in the database if they don't exist*

---

## 🎨 Customization

### Change Colors
Colors are in Tailwind config. Main theme colors:
- Blue: `from-blue-900` / `to-blue-800`
- Yellow Accent: `from-yellow-400` / `to-yellow-500`

Edit `tailwind.config.ts` to change theme globally.

### Modify Content
Each section is a separate component. Edit the text in:
- `src/components/home/about-section.tsx` - Institution info
- `src/components/home/departments-section.tsx` - Department details
- `src/components/home/courses-section.tsx` - Course listings
- etc.

### Add/Remove Sections
Edit `src/components/home/index.tsx` to add or remove sections.

### Change Navbar Links
Edit the `menuItems` array in `src/components/home/navbar.tsx`.

---

## 🔄 User Flows

### Unauthenticated User
```
Visit / → Show Homepage → Click Login → /login → Select Role → 
Enter Credentials → Authenticated → /dashboard
```

### Authenticated User
```
Visit / → Show /dashboard → All features available
```

### Logout
```
Click Logout → Session cleared → Redirect to /login
```

---

## 📱 Responsive Breakpoints

- **Mobile:** < 768px (1 column)
- **Tablet:** 768px - 1024px (2 columns)
- **Desktop:** 1024px - 1920px (3 columns)
- **Large:** > 1920px (optimized spacing)

---

## 🔐 Security Notes

1. **NEXTAUTH_SECRET:** Change this in production!
2. **Database:** Use proper database (PostgreSQL/MySQL) in production
3. **HTTPS:** Always use HTTPS in production
4. **Environment Variables:** Never commit .env files
5. **Password Hashing:** Uses bcryptjs (already configured)

---

## 🛠️ Maintenance

### Database Migrations
After schema changes:
```bash
npm run db:migrate
```

### Reset Database
```bash
npm run db:reset
```

### Build for Production
```bash
npm run build
npm run start
```

---

## 📊 Analytics

The homepage sections are:
- **Hero:** Engagement entry point
- **Departments:** Navigation hub
- **Courses:** Academic information
- **Faculty:** Credibility building
- **Events:** Activity highlights
- **Contact:** Lead capture

Monitor engagement with analytics tools.

---

## 🐛 Troubleshooting

### Animations not working
- Check if Framer Motion is installed: `npm list framer-motion`
- Ensure JavaScript is enabled in browser
- Try disabling browser extensions

### Login not redirecting
- Check NEXTAUTH configuration
- Verify session is properly configured
- Check browser console for errors

### Styling issues
- Clear `.next` cache: `rm -rf .next`
- Rebuild: `npm run dev`
- Check Tailwind CSS configuration

### Database issues
- Ensure DATABASE_URL is set correctly
- Check database file exists in `db/` folder
- Try: `npm run db:generate` and `npm run db:push`

---

## 📞 API Endpoints

All existing API endpoints work unchanged:

- `POST /api/auth/[...nextauth]` - Authentication
- `GET /api/departments` - List departments
- `GET /api/faculty` - List faculty
- `GET /api/students` - List students
- `GET /api/users` - List users
- `POST /api/notifications` - Create notification
- And more...

---

## 🎯 Next Steps

1. ✅ Deploy to production
2. ✅ Test all features
3. ✅ Add real content and images
4. ✅ Set up email notifications
5. ✅ Configure analytics
6. ✅ Set up monitoring

---

## 📚 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js](https://next-auth.js.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [shadcn/ui](https://ui.shadcn.com/)

---

## 💡 Tips & Tricks

1. **Smooth Scrolling:** Click navbar links for smooth scroll to sections
2. **Role Selection:** Users can switch roles on login page
3. **Mobile Menu:** Automatically collapses on smaller screens
4. **Demo Mode:** Use demo credentials to test features
5. **Dark Theme:** System supports light/dark modes (configured in layout)

---

## 📈 Performance Tips

1. Images should be optimized with Next.js Image component
2. Use lazy loading for below-the-fold sections
3. Minimize unused CSS in production
4. Enable caching headers for static assets
5. Use CDN for static files in production

---

## 🎉 You're All Set!

The homepage redesign is complete and ready to use. Start the development server with `npm run dev` and explore the new interface!

---

*For detailed technical documentation, see HOMEPAGE_REDESIGN.md*
