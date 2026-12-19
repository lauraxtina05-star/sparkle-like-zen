import Image from 'next/image';
import {Footer, Header} from '../components';
import {EventInquiryForm} from '../inquiry-form';

export default function PrivateEvents(){return <main><Header dark/>
<section className="event-hero"><div className="event-hero-copy reveal"><p className="eyebrow">Private events + collaborations</p><h1>Tell me what is taking shape.</h1><p>I create birthday gatherings, corporate experiences, retreats, collaborations, workshops, crystal bars, and other intentional moments.</p></div><div className="event-hero-photo image-reveal"><Image src="/images/zen-private-events.jpg" alt="Zen smiling while resting in the grass" fill priority sizes="(max-width:850px) 100vw, 48vw"/></div></section>
<section className="event-form-section"><div><h2>Start with the feeling worth creating.</h2><p>Every detail does not need to be decided yet. Share what is known so far, and I can begin understanding the shape of the experience.</p></div><EventInquiryForm/></section>
<Footer/></main>}
