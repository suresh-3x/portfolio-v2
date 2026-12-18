import ContactRows from '../../components/ContactRows';
import SectionHead from '../../components/SectionHead';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <SectionHead title="Contact" />
      <div className="sec-body">
        <p className="contact__text">Open to senior backend and AI roles, and to consulting.</p>
        <ContactRows />
      </div>
    </section>
  );
}
