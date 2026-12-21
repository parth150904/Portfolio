import React from 'react';
import './SectionHeading.css';

export function SectionHeading({ eyebrow, title, accentWord, description, id }) {
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const [before, ...rest] = title.split(accentWord);
    const after = rest.join(accentWord);
    return (
      <>
        {before}
        <span className="text-lime">{accentWord}</span>
        {after}
      </>
    );
  };

  return (
    <div className="section-heading">
      {eyebrow ? <p className="section-heading__eyebrow mono-label">{eyebrow}</p> : null}
      <h2 id={id} className="section-heading__title">
        {renderTitle()}
      </h2>
      {description ? <p className="section-heading__desc">{description}</p> : null}
    </div>
  );
}
