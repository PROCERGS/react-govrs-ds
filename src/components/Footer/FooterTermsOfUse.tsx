import { Children, type ReactNode } from 'react';
import './FooterTermsOfUse.scss';

export namespace FooterTermsOfUse {
  export interface Props {
    children?: ReactNode;
    image?: { src: string; alt: string };
    embedded?: boolean;
  }
}

export function FooterTermsOfUse({
  children,
  image,
  embedded = false,
}: FooterTermsOfUse.Props) {
  const hasContent = Children.toArray(children).some(
    (child) => typeof child !== 'string' || child.trim().length > 0,
  );

  if (!hasContent && !image?.src) return null;

  return (
    <div
      className={
        embedded
          ? 'govrs-footer-terms govrs-footer-terms--embedded'
          : 'govrs-footer-terms'
      }
    >
      {hasContent && <div className="govrs-footer-terms__text">{children}</div>}
      {image?.src && (
        <div className="govrs-footer-terms__brand">
          <img src={image.src} alt={image.alt} />
        </div>
      )}
    </div>
  );
}
