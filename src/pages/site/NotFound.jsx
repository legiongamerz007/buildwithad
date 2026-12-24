import { Band, ButtonLink } from "../../components/site/Bits";

export default function NotFound() {
  return (
    <>
      <Band title="This page isn't here">
        <p>It may have moved when I rebuilt the site.</p>
      </Band>
      <div className="site-shell section">
        <ButtonLink to="/work">See the work</ButtonLink>
      </div>
    </>
  );
}
