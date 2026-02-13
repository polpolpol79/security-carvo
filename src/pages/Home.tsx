import { Hero } from '../components/sections/Hero';
import { RealTimeStats } from '../components/sections/RealTimeStats';
import { DataStory } from '../components/sections/DataStory';
import { HowItWorks } from '../components/sections/HowItWorks';
import { ContactForm } from '../components/sections/ContactForm';
import { HumanSupport } from '../components/sections/HumanSupport';
import { FAQ } from '../components/sections/FAQ';

export function Home() {
    return (
        <main>
            <Hero />
            <RealTimeStats />
            <DataStory />
            <HumanSupport />
            <HowItWorks />
            <FAQ />
            <ContactForm />
        </main>
    );
}
