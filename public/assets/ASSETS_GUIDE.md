# Portfolio Asset Management Guide

Place your real photographs, screenshots, certificates, videos, and resume PDF inside the matching folder under `public/assets/`, then add the filename(s) to the corresponding data file in `src/data/`.

## Folder Structure

| Folder | Purpose | Data File to Update |
| --- | --- | --- |
| `public/assets/profile/` | Editorial portrait(s) for Hero | `src/data/personal.js` (`portraitImages`) |
| `public/assets/academics/` | College & school photographs | `src/data/personal.js` (`education.college.images`, `education.school.images`) |
| `public/assets/projects/` | Project cover visuals & galleries | `src/data/projects.js` (`images` array per project) |
| `public/assets/hackathons/` | Event & team photography | `src/data/hackathons.js` (`images` array per event) |
| `public/assets/internships/` | Internship certificates (PDF/image) & visuals | `src/data/internships.js` (`certificateFile`, `images`) |
| `public/assets/certificates/` | Verified certificates (PDF or JPG/PNG) | `src/data/certifications.js` (`file` per certificate) |
| `public/assets/mentorship/` | Student mentorship photographs | `src/data/beyondAcademics.js` (`mentorship.images`) |
| `public/assets/chess/` | State-level chess photographs & trophies | `src/data/beyondAcademics.js` (`chess.images`) |
| `public/assets/artwork/` | Portrait drawings & artwork scans | `src/data/beyondAcademics.js` (`artwork.images`) |
| `public/assets/speakers-club/` | Speech videos (`.mp4`/`.webm`) & poster image | `src/data/beyondAcademics.js` (`speakersClub.videos`) |
| `public/assets/resume/` | Your downloadable PDF resume | `src/data/personal.js` (`resumeFile`) |

## Example

To display your Hero portrait:
1. Copy your photo to `public/assets/profile/portrait.jpg`.
2. In `src/data/personal.js`, update:
   ```js
   portraitImages: [
     { src: '/assets/profile/portrait.jpg', alt: 'Sri Divya Dharshini V S' }
   ],
   ```
3. The Hero section will automatically render your portrait inside the editorial champagne-gold frame.
