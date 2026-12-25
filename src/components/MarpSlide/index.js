
import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function MarpSlide({ file }) {
  const slideUrl = useBaseUrl(`/slides/${file}.html`);

  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '16 / 9',
        margin: '24px 0',
        overflow: 'hidden',
        borderRadius: '8px',
      }}
    >
      <iframe
        src={slideUrl}
        title={file}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
        }}
        allowFullScreen
      />
    </div>
  );
}
