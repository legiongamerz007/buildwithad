import { ButtonLink } from "../../components/site/Bits";

export default function NotFound() {
  return (
    <div className="site-shell py-20 md:py-32">
      <h1 className="text-4xl md:text-6xl">This page isn't here</h1>
      <p className="mb-8 mt-5 text-lg text-ink-muted">It may have moved when I rebuilt the site.</p>
      <ButtonLink to="/work">See my work</ButtonLink>
    </div>
  );
}
