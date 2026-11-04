export function PreloadBackground() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            // Preload background image
            if (!document.querySelector('link[rel="preload"][href="/ecclection-bg.webp"]')) {
              const bgLink = document.createElement('link');
              bgLink.rel = 'preload';
              bgLink.href = '/ecclection-bg.webp';
              bgLink.as = 'image';
              bgLink.type = 'image/webp';
              bgLink.setAttribute('fetchPriority', 'high');
              document.head.insertBefore(bgLink, document.head.firstChild);
            }
            
          })();
        `,
      }}
    />
  );
}

