/* =====================================================================
   12THWAY: EDIT THIS FILE to set your logo, images and videos.
   Easiest way: replace the files inside /images with your own,
   keeping the SAME file names. Or change the paths below.
   ===================================================================== */

// Logo (png/svg). Leave empty to show the text logo "12THWAY".
const LOGO='';   // e.g. 'images/logo.svg'

// IMAGES (the sample ones are placeholders)
const IMGS={
  hero:['https://i.pinimg.com/1200x/b9/c3/2f/b9c32f03330b82d960c139f079b9138a.jpg','images/hero-2.jpg'],   // [0]=Creative half, [1]=Technology half (full screen, landscape ~1920x1080)
  ex:['images/expand-creative.jpg','images/expand-technology.jpg'],   // big expanding image: [0]=Creative, [1]=Technology (landscape ~1920x1080)
  gal:['images/gallery-01.jpg','images/gallery-02.jpg','images/gallery-03.jpg','images/gallery-04.jpg','images/gallery-05.jpg','images/gallery-06.jpg','images/gallery-07.jpg','images/gallery-08.jpg','images/gallery-09.jpg','images/gallery-10.jpg','images/gallery-11.jpg','images/gallery-12.jpg','images/gallery-13.jpg','images/gallery-14.jpg'],    // 3D curved gallery, 14 cards (portrait ~800x1050)
  ring:['images/ring-01.jpg','images/ring-02.jpg','images/ring-03.jpg','images/ring-04.jpg','images/ring-05.jpg','images/ring-06.jpg','images/ring-07.jpg','images/ring-08.jpg','images/ring-09.jpg','images/ring-10.jpg','images/ring-11.jpg','images/ring-12.jpg','images/ring-13.jpg','images/ring-14.jpg'],   // circular photo ring, 14 cards (portrait ~600x800)
  wall:['images/wall-01.jpg','images/wall-02.jpg','images/wall-03.jpg','images/wall-04.jpg','images/wall-05.jpg','images/wall-06.jpg','images/wall-07.jpg','images/wall-08.jpg','images/wall-09.jpg','images/wall-10.jpg','images/wall-11.jpg','images/wall-12.jpg'],    // "Content worth watching" wall, 12 tiles (any ratio ~800px wide)
  work:['images/work-01.jpg','images/work-02.jpg','images/work-03.jpg'],    // Recent work, 3 thumbnails (4:3 ~1200x900)
  tm:['images/testimonial-01.jpg','images/testimonial-02.jpg','images/testimonial-03.jpg']    // Testimonial slider cards, 3 (16:10 ~1600x1000), also used as video poster
};

// VIDEOS (optional). Put an .mp4 path in the same position to replace that image
// with a muted looping video. Leave '' to keep the image.
// Tip: keep each video under ~8MB, H.264 mp4, no audio needed for loops.
const VIDS={
  hero:['video/creative.mp4','video/creative.mp4'],                  // e.g. ['videos/creative.mp4','videos/tech.mp4']
  ex:['',''],                    // expanding sections
  wall:['','','','','','','','','','','',''],   // video wall (best place for videos!)
  work:['','',''],               // recent work thumbnails
  tm:['','','']                  // testimonial video cards, e.g. 'videos/client-1.mp4'
};
